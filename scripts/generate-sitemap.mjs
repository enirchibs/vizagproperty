// Builds public/sitemap.xml from the site's real pages plus live listings and
// published blog posts in Supabase. Run with: npm run sitemap
// Only list pages that exist and have their own content: no search-result URLs,
// no keyword variants, no redirects.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://vizagproperty.co.in';

const env = Object.fromEntries(
  fs.readFileSync(path.join(root, '.env'), 'utf8')
    .split(/\r?\n/).filter(l => /^\w+=/.test(l))
    .map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()])
);
const SB = env.VITE_SUPABASE_URL, KEY = env.VITE_SUPABASE_ANON_KEY;

async function rows(query) {
  const res = await fetch(`${SB}/rest/v1/${query}`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } });
  if (!res.ok) throw new Error(`${query}: ${res.status} ${await res.text()}`);
  return res.json();
}

const STATIC = [
  '/', '/properties', '/about', '/contact', '/blog', '/guides',
  '/privacy-policy', '/terms-and-conditions', '/disclaimer',
  // Category pages
  '/flats-for-sale-in-vizag', '/flats-for-rent-vizag', '/villas-in-vizag', '/pg-hostels-in-vizag',
  '/residential-property-in-vizag', '/gated-community-plots-vizag', '/vmrda-approved-plots-vizag',
  '/plots/bhogapuram', '/commercial/office-space', '/projects',
  // Localities
  '/localities', '/madhurawada', '/yendada', '/pm-palem', '/mvp-colony', '/gajuwaka',
  // Tools and guides
  '/market-trends', '/home-loan-emi-calculator', '/legal-verification', '/nri-investments',
  '/insights/bhogapuram-airport-impact', '/rera-approved-projects-vizag', '/vmrda-approved-layouts-vizag',
  '/vmrda/master-plan', '/vmrda/master-plan/land-use', '/vmrda/master-plan/roads',
  '/property-prices-vizag',
  '/home-loans', '/home-loans/compare', '/home-loans/emi-calculator', '/home-loans/eligibility',
  '/home-loans/affordability', '/home-loans/stamp-duty', '/home-loans/documents', '/home-loans/guide',
];

const day = d => (d ? new Date(d) : new Date()).toISOString().slice(0, 10);
const urls = STATIC.map(p => ({ loc: BASE + p, lastmod: day() }));

const props = await rows('properties?select=id,updated_at,created_at&status=eq.approved');
props.forEach(p => urls.push({ loc: `${BASE}/property/${p.id}`, lastmod: day(p.updated_at || p.created_at) }));

const hidden = new Set(JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'hiddenBlogSlugs.json'), 'utf8')));
const posts = (await rows('blog_posts?select=slug,updated_at,created_at&published=eq.true')).filter(p => !hidden.has(p.slug));
posts.forEach(p => urls.push({ loc: `${BASE}/blog/${encodeURIComponent(p.slug)}`, lastmod: day(p.updated_at || p.created_at) }));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${STATIC.length} pages, ${props.length} properties, ${posts.length} blog posts`);
