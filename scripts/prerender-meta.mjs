// Runs after `vite build`. Writes one HTML file per page (dist/<route>.html) with
// that page's own <title>, description and canonical link, so crawlers that don't
// run JavaScript (Bing, Applebot, social previews) see the right page details.
// Cloudflare serves /flats-for-sale-in-vizag from flats-for-sale-in-vizag.html.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const BASE = 'https://vizagproperty.co.in';
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const pageMeta = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'pageMeta.json'), 'utf8'));

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function render(route, { title, description, image }) {
  const url = BASE + (route === '/' ? '/' : route);
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${esc(image || BASE + '/og-image.jpg')}">`,
  ].filter(Boolean).join('\n    ');
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<link rel="canonical"[^>]*>/, '');
  // The hero image is only on the home page; don't make other pages download it first.
  if (route !== '/') html = html.replace(/\s*<link rel="preload" as="image"[^>]*>/, '');
  return html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${head}`);
}

function write(route, meta) {
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1) + '.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(route, meta));
}

let count = 0;
for (const [route, meta] of Object.entries(pageMeta)) { write(route, meta); count++; }

// Property pages: same title and description the page sets in the browser.
function readEnv() {
  const env = { ...process.env };
  const f = path.join(root, '.env');
  if (fs.existsSync(f)) {
    for (const l of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
      const i = l.indexOf('=');
      if (/^\w+=/.test(l) && !env[l.slice(0, i)]) env[l.slice(0, i)] = l.slice(i + 1).trim();
    }
  }
  return env;
}
const env = readEnv();
let props = 0;
if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) {
  try {
    const res = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/properties?select=id,title,bedrooms,area_sqft,listing_type,property_type,images,localities(name)&status=eq.approved`, {
      headers: { apikey: env.VITE_SUPABASE_ANON_KEY, Authorization: `Bearer ${env.VITE_SUPABASE_ANON_KEY}` },
    });
    if (!res.ok) throw new Error(`${res.status}`);
    for (const p of await res.json()) {
      const where = p.localities?.name ? `${p.localities.name}, Vizag` : 'Visakhapatnam';
      write(`/property/${p.id}`, {
        title: `${p.title} in ${where} | VizagProperty`,
        description: `${p.title} in ${where}. ${p.bedrooms && p.property_type !== 'pg_hostel' ? p.bedrooms + ' BHK, ' : ''}${p.area_sqft && p.property_type !== 'pg_hostel' ? p.area_sqft + ' sq.ft, ' : ''}${p.property_type === 'pg_hostel' ? 'Hostel, monthly rent' : p.listing_type === 'sale' ? 'for sale' : 'for rent'}. Contact the owner directly on Vizag Property.`,
        image: Array.isArray(p.images) ? p.images[0] : undefined,
      });
      props++;
    }
  } catch (e) {
    console.warn(`prerender-meta: skipped property pages (${e.message})`);
  }
} else {
  console.warn('prerender-meta: no Supabase env vars, skipped property pages');
}
console.log(`prerender-meta: ${count} pages, ${props} property pages`);
