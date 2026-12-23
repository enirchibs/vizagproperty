// Asking-price summaries built only from the site's own approved listings.
// Used instead of hand-typed "average rate" figures, which had no source.

interface PricedListing {
  property_type: string;
  listing_type: string;
  price: number | null;
  area_sqft?: number | null;
}

export interface PriceRow {
  label: string;
  count: number;
  range: string;
}

export function formatRupees(n: number): string {
  if (n >= 1_00_00_000) return `₹${trim(n / 1_00_00_000)} crore`;
  if (n >= 1_00_000) return `₹${trim(n / 1_00_000)} lakh`;
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

function trim(x: number): string {
  return (Math.round(x * 100) / 100).toString();
}

const GROUPS: { label: string; rent: boolean; test: (p: PricedListing) => boolean; perSqft?: boolean }[] = [
  { label: 'Flats for sale', rent: false, perSqft: true, test: p => p.property_type === 'flat_apartment' && p.listing_type === 'sale' },
  { label: 'Houses & villas for sale', rent: false, perSqft: true, test: p => p.property_type === 'independent_house_villa' && p.listing_type === 'sale' },
  { label: 'Plots & land for sale', rent: false, test: p => ['plot_land', 'commercial_plot', 'industrial_land'].includes(p.property_type) && p.listing_type === 'sale' },
  // Hostels are priced per bed per month, whatever listing type the owner picked.
  { label: 'Hostels & PG (per month)', rent: true, test: p => p.property_type === 'pg_hostel' },
  { label: 'Flats for rent (per month)', rent: true, test: p => p.property_type === 'flat_apartment' && p.listing_type === 'rent' },
  { label: 'Houses for rent (per month)', rent: true, test: p => p.property_type === 'independent_house_villa' && p.listing_type === 'rent' },
  { label: 'Shops, offices & godowns for rent (per month)', rent: true, test: p => ['shop', 'office', 'showroom', 'warehouse'].includes(p.property_type) && p.listing_type === 'rent' },
];

/** Leaves out prices that are clearly typing mistakes (for example ₹1.85 for a house). */
function plausible(price: number, rent: boolean): boolean {
  return rent ? price >= 1_000 && price <= 5_00_000 : price >= 1_00_000;
}

export function askingPriceSummary(listings: PricedListing[]): PriceRow[] {
  const rows: PriceRow[] = [];
  for (const g of GROUPS) {
    const items = listings.filter(p => {
      if (!g.test(p) || p.price == null || !plausible(Number(p.price), g.rent)) return false;
      // For built homes, a rate far outside normal Vizag levels is almost always a typo (₹7.5 lakh for 75 lakh).
      if (g.perSqft && p.area_sqft && Number(p.area_sqft) >= 300) {
        const rate = Number(p.price) / Number(p.area_sqft);
        if (rate < 1_500 || rate > 30_000) return false;
      }
      return true;
    });
    if (items.length === 0) continue;
    const prices = items.map(p => Number(p.price));
    const lo = Math.min(...prices);
    const hi = Math.max(...prices);
    let range = lo === hi ? formatRupees(lo) : `${formatRupees(lo)} – ${formatRupees(hi)}`;
    if (g.perSqft) {
      const rates = items
        .filter(p => p.area_sqft && Number(p.area_sqft) >= 300)
        .map(p => Number(p.price) / Number(p.area_sqft));
      if (rates.length > 0) {
        const rlo = Math.min(...rates);
        const rhi = Math.max(...rates);
        const fmt = (r: number) => `₹${(Math.round(r / 100) * 100).toLocaleString('en-IN')}`;
        range += fmt(rlo) === fmt(rhi) ? ` (about ${fmt(rlo)} per sq.ft)` : ` (${fmt(rlo)} – ${fmt(rhi)} per sq.ft)`;
      }
    }
    rows.push({ label: g.label, count: items.length, range });
  }
  return rows;
}
