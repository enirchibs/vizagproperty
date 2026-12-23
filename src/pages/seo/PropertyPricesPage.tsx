import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { TrendingUp, ArrowRight, ExternalLink } from 'lucide-react';
import { openWhatsApp } from '../../lib/whatsapp';
import { supabase } from '../../lib/supabase';
import { askingPriceSummary, PriceRow } from '../../lib/listingPrices';

// Spellings in the localities table that mean the same area.
const SAME_AREA: Record<string, string> = {
  'Tagarapuvalasa': 'Thagarapuvalasa',
  'Bheemunipatnam ( Bheemili )': 'Bheemunipatnam',
  'Bheemili': 'Bheemunipatnam',
  'Akkivaram': 'Bhogapuram',
};

const AREA_PAGES: Record<string, string> = {
  'Madhurawada': '/madhurawada',
  'Yendada': '/yendada',
  'PM Palem': '/pm-palem',
  'MVP Colony': '/mvp-colony',
  'Gajuwaka': '/gajuwaka',
  'Rushikonda': '/localities/rushikonda',
  'Kommadi': '/localities/kommadi',
  'Seethammadhara': '/localities/seethammadhara',
  'Bheemunipatnam': '/localities/bheemunipatnam',
  'Pendurthi': '/localities/pendurthi',
  'Thagarapuvalasa': '/localities/thagarapuvalasa',
  'Duvvada': '/localities/duvvada',
  'Visalakshi Nagar': '/localities/visalakshi-nagar',
  'Bhogapuram': '/localities/bhogapuram',
};

// What could move prices, in words. No invented percentages.
const DRIVERS: { area: string; driver: string }[] = [
  { area: 'Madhurawada, Kommadi, Rushikonda', driver: 'IT companies in the IT SEZ hills and proposed data centres' },
  { area: 'Gajuwaka, Duvvada, Autonagar', driver: 'Vizag Steel Plant, the port and industrial jobs' },
  { area: 'Bhogapuram, Anandapuram, Thagarapuvalasa', driver: 'The new Bhogapuram international airport and NH16' },
  { area: 'Yendada, PM Palem, MVP Colony', driver: 'Closeness to the IT hills, the beach road and established schools and hospitals' },
  { area: 'Atchutapuram and the pharma belt', driver: 'Pharma and manufacturing units along the coast' },
];

interface AreaRow { area: string; count: number; rows: PriceRow[] }

export function PropertyPricesPage() {
  const canonicalUrl = 'https://vizagproperty.co.in/property-prices-vizag';
  const [areas, setAreas] = useState<AreaRow[]>([]);
  const [loading, setLoading] = useState(true);
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from('properties')
        .select('property_type, listing_type, price, area_sqft, localities(name)')
        .eq('status', 'approved');
      if (cancelled) return;
      if (error || !data) {
        setLoading(false);
        return;
      }
      const byArea = new Map<string, typeof data>();
      for (const p of data as any[]) {
        const raw = p.localities?.name as string | undefined;
        if (!raw) continue;
        const area = SAME_AREA[raw] || raw;
        byArea.set(area, [...(byArea.get(area) || []), p]);
      }
      const rows: AreaRow[] = [...byArea.entries()]
        .map(([area, list]) => ({ area, count: list.length, rows: askingPriceSummary(list as any) }))
        .filter(r => r.rows.length > 0)
        .sort((a, b) => b.count - a.count || a.area.localeCompare(b.area));
      setAreas(rows);
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <SEOHead
        title="Property Prices in Vizag | Asking Prices by Area"
        description="Asking prices for flats, plots, houses and hostels in Visakhapatnam, by area, taken from live listings on VizagProperty."
        canonicalUrl={canonicalUrl}
        url={canonicalUrl}
      />

      <section className="bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-emerald-300 text-xs md:text-sm font-bold uppercase tracking-wider mb-2">
            <TrendingUp className="w-4 h-4" /> Prices
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">Property prices in Vizag</h1>
          <p className="text-base md:text-lg text-gray-200 max-w-3xl leading-relaxed">
            Asking prices from the listings on this site right now, area by area. They show what owners are asking,
            not what properties sold for. For official values, use the government links further down.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-10 space-y-8">
        <section className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Asking prices by area</h2>
          <p className="text-xs text-gray-500 mb-5">
            From approved listings on VizagProperty, as on {today}. Prices that are clearly typing mistakes are left out.
            Areas with few listings can look very different next month.
          </p>
          {loading ? (
            <div className="h-40 bg-gray-100 rounded-2xl animate-pulse" />
          ) : areas.length === 0 ? (
            <p className="text-sm text-gray-600">No priced listings right now.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-700">
                  <tr>
                    <th className="py-3 px-4">Area</th>
                    <th className="py-3 px-4">Listings</th>
                    <th className="py-3 px-4">Asking prices</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-800 align-top">
                  {areas.map(a => (
                    <tr key={a.area}>
                      <td className="py-3 px-4 font-bold text-gray-900">
                        {AREA_PAGES[a.area] ? (
                          <Link to={AREA_PAGES[a.area]} className="text-primary-700 hover:underline inline-flex items-center gap-1">
                            {a.area} <ArrowRight className="w-3 h-3" />
                          </Link>
                        ) : a.area}
                      </td>
                      <td className="py-3 px-4">{a.count}</td>
                      <td className="py-3 px-4">
                        <ul className="space-y-1">
                          {a.rows.map(r => (
                            <li key={r.label}>
                              <span className="text-gray-600">{r.label}{r.count > 1 ? ` (${r.count})` : ''}:</span> <strong>{r.range}</strong>
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-4">What could push prices up</h2>
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-700">
              <tr>
                <th className="py-3 px-4">Areas</th>
                <th className="py-3 px-4">Main driver</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-800">
              {DRIVERS.map(d => (
                <tr key={d.area}>
                  <td className="py-3 px-4 font-bold text-gray-900">{d.area}</td>
                  <td className="py-3 px-4">{d.driver}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-3">
            None of this guarantees a price rise. Projects get delayed or cancelled, so check their status before buying for growth.
          </p>
        </section>

        <section className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Official values and checks</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
            <li>
              Government market value (used for stamp duty and registration):{' '}
              <a href="https://registration.ap.gov.in/" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline inline-flex items-center gap-1">
                AP Registration and Stamps Department <ExternalLink className="w-3 h-3" />
              </a>
            </li>
            <li>
              Layout approvals:{' '}
              <a href="https://vmrda.ap.gov.in/" target="_blank" rel="noopener noreferrer" className="text-primary-700 underline inline-flex items-center gap-1">
                VMRDA <ExternalLink className="w-3 h-3" />
              </a>
            </li>
            <li>
              Registration charges for your budget: <Link to="/home-loans/stamp-duty" className="text-primary-700 underline">stamp duty calculator</Link>
            </li>
          </ul>
        </section>

        <section className="bg-gradient-to-r from-primary-900 to-indigo-900 text-white p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold mb-2">Looking in a particular area?</h2>
            <p className="text-sm text-gray-200 max-w-xl">Tell us the area and budget on WhatsApp and we’ll send matching listings.</p>
          </div>
          <button
            onClick={() => openWhatsApp('Hi, I am looking for property in Vizag. Area and budget: ')}
            className="bg-accent-500 hover:bg-accent-600 text-slate-900 font-extrabold px-6 py-3 rounded-xl text-sm shadow-md transition-all whitespace-nowrap"
          >
            Ask on WhatsApp
          </button>
        </section>
      </main>
    </div>
  );
}
