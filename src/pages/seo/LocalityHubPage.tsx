import { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Property } from '../../types';
import { PropertyCard } from '../../components/PropertyCard';
import { SEOHead } from '../../components/SEOHead';
import { NotFoundPage } from '../NotFoundPage';
import { sortPropertiesGlobalPreference } from '../../lib/searchFilters';
import { openWhatsApp } from '../../lib/whatsapp';
import { askingPriceSummary } from '../../lib/listingPrices';
import localityFacts from '../../data/localityFacts.json';
import { MapPin, MessageCircle, ShieldCheck } from 'lucide-react';

interface LocalityDetails {
  name: string;
  /** Other spellings used for this area in the localities table. */
  aliases?: string[];
  metaTitle: string;
  metaDesc: string;
  keywords: string;
  highlights: string[];
  description: string;
  demand: string;
}

interface Place { name: string; km: number }
interface Facts { pin: string | null; nearby: Place[]; schools: Place[]; hospitals: Place[] }
const FACTS: Record<string, Facts> = localityFacts;

// Plain, checkable descriptions only. No prices here: prices come from live listings.
const LOCALITY_DATA: Record<string, LocalityDetails> = {
  'rushikonda': {
    name: 'Rushikonda',
    metaTitle: 'Property in Rushikonda, Vizag | Flats, Villas & Plots',
    metaDesc: 'Flats, villas and plots for sale and rent in Rushikonda, Visakhapatnam, near the IT SEZ hills and Rushikonda beach.',
    keywords: 'rushikonda property, flats in rushikonda vizag, rushikonda real estate',
    highlights: ['Rushikonda beach (Blue Flag certified)', 'Next to the IT SEZ hills', 'GITAM University nearby', 'On the beach road to Bheemili'],
    description: 'Rushikonda is a beach suburb on the Vizag–Bheemili beach road, next to the IT SEZ hills where many of the city’s IT offices are. GITAM University is close by.',
    demand: 'IT offices on the nearby hills and the beach road keep demand for homes here.'
  },
  'kommadi': {
    name: 'Kommadi',
    metaTitle: 'Property in Kommadi, Vizag | Flats & Plots for Sale',
    metaDesc: 'Flats and plots for sale in Kommadi, Visakhapatnam, about 3 km north of Madhurawada off NH16. Live listings with direct owner contact.',
    keywords: 'kommadi property, flats in kommadi, plots in kommadi vizag',
    highlights: ['About 3 km north of Madhurawada', 'Off NH16', 'Newer apartment projects and plot layouts', 'Close to the IT SEZ corridor'],
    description: 'Kommadi is a residential area about 3 km north of Madhurawada, off NH16. Many of the newer apartment projects and plot layouts in north Vizag are here.',
    demand: 'Closeness to Madhurawada and the IT corridor brings buyers looking for lower prices.'
  },
  'seethammadhara': {
    name: 'Seethammadhara',
    metaTitle: 'Property in Seethammadhara, Vizag | Flats & Houses',
    metaDesc: 'Flats and houses for sale and rent in Seethammadhara, central Visakhapatnam, close to schools, colleges and hospitals.',
    keywords: 'seethammadhara property, flats in seethammadhara vizag',
    highlights: ['Central Vizag', 'Next to Maddilapalem and Akkayyapalem', 'Many schools and colleges within 2 km', 'Many hospitals within 2 km'],
    description: 'Seethammadhara is an established central neighbourhood next to Maddilapalem and Akkayyapalem, with schools, colleges and hospitals close by.',
    demand: 'An established central area, so most sales are resale flats and houses.'
  },
  'bheemunipatnam': {
    name: 'Bheemunipatnam',
    aliases: ['Bheemunipatnam ( Bheemili )', 'Bheemili'],
    metaTitle: 'Property in Bheemunipatnam (Bheemili), Vizag | Plots & Houses',
    metaDesc: 'Plots and houses for sale in Bheemunipatnam (Bheemili), at the northern end of the Vizag beach road. Check every layout’s approval before you pay.',
    keywords: 'bheemunipatnam property, bheemili plots, property in bheemili vizag',
    highlights: ['Historic coastal town', 'Northern end of the Vizag beach road', 'About 4 km from Thagarapuvalasa', 'Plot layouts towards the airport road'],
    description: 'Bheemunipatnam, usually called Bheemili, is an old coastal town at the northern end of the Vizag beach road, about 4 km from Thagarapuvalasa.',
    demand: 'The beach road and the new airport to the north are bringing interest in plots here.'
  },
  'pendurthi': {
    name: 'Pendurthi',
    metaTitle: 'Property in Pendurthi, Vizag | Flats, Houses & Plots',
    metaDesc: 'Flats, houses and plots for sale in Pendurthi, western Visakhapatnam, near the railway station and government hospital.',
    keywords: 'pendurthi property, plots in pendurthi, houses in pendurthi vizag',
    highlights: ['Western Visakhapatnam', 'Railway station', 'Government hospital in town', 'Lower-priced flats, houses and plots'],
    description: 'Pendurthi is a suburb in western Visakhapatnam with its own railway station and government hospital. Flats, houses and plots here are usually priced below the city centre.',
    demand: 'Buyers looking for lower prices than central Vizag.'
  },
  'thagarapuvalasa': {
    name: 'Thagarapuvalasa',
    aliases: ['Tagarapuvalasa'],
    metaTitle: 'Hostels in Thagarapuvalasa near ANITS | PG & Property, Vizag',
    metaDesc: 'Boys’ and girls’ hostels in Thagarapuvalasa (Tagarapuvalasa) near ANITS, with monthly rent, photos and direct owner contact.',
    keywords: 'hostels in thagarapuvalasa, tagarapuvalasa hostels, anits hostels, pg in tagarapuvalasa',
    highlights: ['On NH16, north of Visakhapatnam', 'Student hostels near ANITS, Sangivalasa', 'About 4 km from Bheemili', 'NRI General Hospital under 1 km'],
    description: 'Thagarapuvalasa (also spelt Tagarapuvalasa) is a town on NH16 north of Visakhapatnam city, about 4 km from Bheemili. Most listings here are student hostels for the colleges nearby, including ANITS at Sangivalasa.',
    demand: 'Students at the nearby engineering and medical colleges keep hostel rooms in demand.'
  },
  'duvvada': {
    name: 'Duvvada',
    metaTitle: 'Property in Duvvada, Vizag | Flats & Houses',
    metaDesc: 'Flats and houses for sale and rent in Duvvada, south-west Visakhapatnam, near Duvvada railway station and the Visakhapatnam SEZ.',
    keywords: 'duvvada property, flats in duvvada, houses in duvvada vizag',
    highlights: ['Duvvada railway station', 'Visakhapatnam SEZ', 'Near Gajuwaka and the steel plant', 'Engineering colleges nearby'],
    description: 'Duvvada is in south-west Visakhapatnam, around Duvvada railway station and the Visakhapatnam SEZ, close to Gajuwaka and the steel plant.',
    demand: 'Jobs at the SEZ, the steel plant and the railway keep rental demand here.'
  },
  'visalakshi-nagar': {
    name: 'Visalakshi Nagar',
    metaTitle: 'Property in Visalakshi Nagar, Vizag | Flats & Houses',
    metaDesc: 'Flats and houses for sale and rent in Visalakshi Nagar, Visakhapatnam, near Kailasagiri and the beach road.',
    keywords: 'visalakshi nagar property, flats in visalakshi nagar vizag',
    highlights: ['Near Kailasagiri', 'Close to the beach road', 'Near the Arilova hospitals', 'Mostly residential'],
    description: 'Visalakshi Nagar is a residential area near Kailasagiri and the beach road, a short drive from the hospitals at Arilova.',
    demand: 'Steady demand for homes close to the beach road.'
  },
  'bhogapuram': {
    name: 'Bhogapuram',
    aliases: ['Akkivaram'],
    metaTitle: 'Plots in Bhogapuram, Vizag | Land near the New Airport',
    metaDesc: 'Plots and land for sale around Bhogapuram, north of Visakhapatnam, where the new international airport is being built. Check every layout’s approval before you pay.',
    keywords: 'bhogapuram plots, land in bhogapuram, plots near bhogapuram airport',
    highlights: ['New Bhogapuram international airport', 'On NH16, north of Visakhapatnam', 'Mostly open plots and land', 'Check approvals carefully'],
    description: 'Bhogapuram is on NH16 north of Visakhapatnam, where the new Bhogapuram international airport is being built. Buyers here mainly look for plots; check every layout’s approval before paying.',
    demand: 'The new international airport is the main reason buyers are looking at land here.'
  }
};

const NAV = [
  { name: 'Madhurawada', to: '/madhurawada' },
  { name: 'Yendada', to: '/yendada' },
  { name: 'PM Palem', to: '/pm-palem' },
  { name: 'MVP Colony', to: '/mvp-colony' },
  { name: 'Gajuwaka', to: '/gajuwaka' },
  ...Object.entries(LOCALITY_DATA).map(([slug, d]) => ({ name: d.name, to: `/localities/${slug}` })),
];

function matchesTab(p: Property, tab: string): boolean {
  switch (tab) {
    case 'flat': return p.property_type === 'flat_apartment';
    case 'plot': return ['plot_land', 'industrial_land', 'commercial_plot'].includes(p.property_type);
    case 'house': return p.property_type === 'independent_house_villa' || p.property_type === 'farmhouse';
    case 'hostel': return p.property_type === 'pg_hostel';
    case 'commercial': return p.category === 'commercial' || ['office', 'shop', 'showroom', 'warehouse', 'commercial_plot'].includes(p.property_type);
    case 'rent': return p.listing_type === 'rent';
    default: return true;
  }
}

export function LocalityHubPage() {
  const { localitySlug } = useParams<{ localitySlug?: string }>();
  const location = useLocation();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<'all' | 'flat' | 'plot' | 'house' | 'hostel' | 'commercial' | 'rent'>('all');

  const slug = (localitySlug || '').toLowerCase();
  const info = LOCALITY_DATA[slug];
  const facts = FACTS[slug];
  const canonicalUrl = `https://vizagproperty.co.in/localities/${slug}`;

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const typeParam = (params.get('type') || params.get('category') || params.get('listing') || '').toLowerCase();
    if (['flat', 'plot', 'house', 'hostel', 'commercial', 'rent'].includes(typeParam)) {
      setSelectedTab(typeParam as typeof selectedTab);
    }
  }, [location.search]);

  useEffect(() => {
    if (!info) return;
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        // Only this area's own listings; never fill the page with other areas.
        const names = [info.name, ...(info.aliases || [])];
        const { data, error } = await supabase
          .from('properties')
          .select('*, localities!inner(name, slug, city)')
          .in('localities.name', names)
          .eq('status', 'approved')
          .limit(60);
        if (error) throw error;
        if (!cancelled) setProperties(sortPropertiesGlobalPreference(data || [], undefined, info.name));
      } catch (err) {
        console.error('Locality load error:', err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [info]);

  if (!info) {
    return <NotFoundPage />;
  }

  const filteredProperties = properties.filter(p => matchesTab(p, selectedTab));

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'flat', label: 'Flats' },
    { id: 'plot', label: 'Plots & land' },
    { id: 'house', label: 'Houses & villas' },
    { id: 'hostel', label: 'Hostels & PG' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'rent', label: 'For rent' },
  ].filter(t => t.id === 'all' || properties.some(p => matchesTab(p, t.id)));

  const prices = askingPriceSummary(properties);
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Place',
      name: `${info.name}, Visakhapatnam`,
      description: info.description,
      url: canonicalUrl,
      address: {
        '@type': 'PostalAddress',
        addressLocality: info.name,
        ...(facts?.pin ? { postalCode: facts.pin } : {}),
        addressRegion: 'Andhra Pradesh',
        addressCountry: 'IN'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vizagproperty.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'Localities', item: 'https://vizagproperty.co.in/localities' },
        { '@type': 'ListItem', position: 3, name: info.name, item: canonicalUrl }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <SEOHead
        title={info.metaTitle}
        description={info.metaDesc}
        canonicalUrl={canonicalUrl}
        url={canonicalUrl}
        keywords={info.keywords}
        schema={schema}
      />

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-950 via-primary-900 to-slate-950 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <nav className="text-xs text-sky-300 mb-3" aria-label="Breadcrumb">
            <Link to="/" className="hover:underline">Home</Link> › <Link to="/localities" className="hover:underline">Localities</Link> › <span className="text-white">{info.name}</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">
            Property in {info.name}, Vizag
          </h1>
          <p className="text-base md:text-lg text-gray-200 max-w-3xl leading-relaxed">{info.description}</p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs md:text-sm">
            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20">
              <span className="text-gray-300">Live listings:</span>{' '}
              <strong className="text-yellow-300">{loading ? '…' : properties.length}</strong>
            </div>
            {facts?.pin && (
              <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20">
                <span className="text-gray-300">PIN code:</span> <strong className="text-white">{facts.pin}</strong>
              </div>
            )}
            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20">
              <span className="text-gray-300">Demand:</span> <strong className="text-emerald-300">{info.demand}</strong>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-10 space-y-8">

        {/* Listings */}
        <section className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Listings in {info.name}</h2>
              <p className="text-xs md:text-sm text-gray-600 mt-1">Posted by owners, builders and agents, and approved by our team.</p>
            </div>
            <button
              onClick={() => openWhatsApp(`Hi, I am looking for property in ${info.name}, Vizag`)}
              className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" /> Ask on WhatsApp
            </button>
          </div>

          {tabs.length > 2 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedTab === tab.id ? 'bg-primary-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {loading ? (
              [1, 2, 3, 4].map(i => <div key={i} className="h-72 bg-gray-200 rounded-2xl animate-pulse"></div>)
            ) : filteredProperties.length > 0 ? (
              filteredProperties.map(p => <PropertyCard key={p.id} property={p} />)
            ) : (
              <div className="col-span-full text-center py-10 text-gray-600 text-sm">
                No listings in {info.name} right now.{' '}
                <Link to="/properties" className="text-primary-700 font-bold underline">See all Vizag listings</Link>{' '}
                or <Link to="/add-property" className="text-primary-700 font-bold underline">post your property</Link>.
              </div>
            )}
          </div>
        </section>

        {/* Asking prices from this area's own listings */}
        {prices.length > 0 && (
          <section className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm">
            <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-1">Asking prices in {info.name}</h2>
            <p className="text-xs text-gray-500 mb-4">
              From the listings above, as on {today}. These are owners’ asking prices, not sale prices or government values.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-700 text-xs font-bold border-b border-gray-200">
                  <tr>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Listings</th>
                    <th className="py-3 px-4">Asking range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-800">
                  {prices.map(row => (
                    <tr key={row.label}>
                      <td className="py-3 px-4 font-bold text-gray-900">{row.label}</td>
                      <td className="py-3 px-4">{row.count}</td>
                      <td className="py-3 px-4">{row.range}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Key facts and what's nearby (OpenStreetMap) */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
            <h2 className="text-lg font-extrabold text-gray-900 mb-3">About {info.name}</h2>
            <ul className="space-y-2 text-sm text-gray-700">
              {info.highlights.map(h => (
                <li key={h} className="flex gap-2"><MapPin className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5" />{h}</li>
              ))}
            </ul>
          </div>

          {facts && (facts.schools.length > 0 || facts.hospitals.length > 0) && (
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <h2 className="text-lg font-extrabold text-gray-900 mb-3">Within 2 km</h2>
              {facts.schools.length > 0 && (
                <>
                  <h3 className="text-xs font-bold uppercase text-gray-600 mb-1">Schools & colleges</h3>
                  <ul className="text-sm text-gray-700 mb-3 space-y-1">
                    {facts.schools.map(s => <li key={s.name}>{s.name} <span className="text-gray-500">({s.km} km)</span></li>)}
                  </ul>
                </>
              )}
              {facts.hospitals.length > 0 && (
                <>
                  <h3 className="text-xs font-bold uppercase text-gray-600 mb-1">Hospitals & clinics</h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {facts.hospitals.map(s => <li key={s.name}>{s.name} <span className="text-gray-500">({s.km} km)</span></li>)}
                  </ul>
                </>
              )}
              <p className="text-[11px] text-gray-500 mt-3">Straight-line distances from OpenStreetMap data.</p>
            </div>
          )}

          {facts && facts.nearby.length > 0 && (
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <h2 className="text-lg font-extrabold text-gray-900 mb-3">Nearby areas</h2>
              <ul className="text-sm text-gray-700 space-y-1">
                {facts.nearby.map(n => {
                  const link = NAV.find(l => l.name.toLowerCase() === n.name.toLowerCase());
                  return (
                    <li key={n.name}>
                      {link ? <Link to={link.to} className="text-primary-700 font-semibold hover:underline">{n.name}</Link> : n.name}{' '}
                      <span className="text-gray-500">({n.km} km)</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>

        {/* Map */}
        <section className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Map of {info.name}</h2>
          <div className="w-full h-80 bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
            <iframe
              title={`Map of ${info.name}`}
              width="100%"
              height="100%"
              frameBorder="0"
              loading="lazy"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(info.name + ', Visakhapatnam, Andhra Pradesh')}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
            />
          </div>
        </section>

        {/* Before you pay */}
        <section className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-700" /> Before you pay an advance
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700">
            <li>Visit the property and meet the owner in person.</li>
            <li>For plots, ask for the layout’s VMRDA approval number and check it on the <a href="https://vmrda.ap.gov.in/" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">VMRDA website</a>.</li>
            <li>Check the title documents and encumbrance certificate. See our <Link to="/legal-verification" className="text-primary-700 underline">legal verification checklist</Link>.</li>
            <li>For hostels and rentals, get the rent, deposit and notice period in writing.</li>
          </ul>
        </section>

        {/* Other areas */}
        <section className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Other areas in Vizag</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {NAV.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`p-2.5 rounded-xl text-center text-xs font-bold border transition-all ${
                  l.to.endsWith(`/${slug}`) ? 'bg-primary-600 text-white border-primary-600' : 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {l.name}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
