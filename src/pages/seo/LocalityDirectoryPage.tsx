import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { MapPin, ArrowRight } from 'lucide-react';

export function LocalityDirectoryPage() {
  const canonicalUrl = 'https://vizagproperty.co.in/localities';

  const localities = [
    { name: 'Madhurawada', slug: '/madhurawada', type: 'IT & residential', growth: 'IT companies in the IT SEZ and proposed data centres' },
    { name: 'Yendada', slug: '/yendada', type: 'Gated communities', growth: 'Nearby IT hill offices and the beach road' },
    { name: 'Rushikonda', slug: '/localities/rushikonda', type: 'Beach & IT SEZ', growth: 'IT hill offices and the beach road' },
    { name: 'PM Palem', slug: '/pm-palem', type: 'Residential', growth: 'Close to the IT SEZ and the cricket stadium' },
    { name: 'Kommadi', slug: '/localities/kommadi', type: 'Newer flats & layouts', growth: 'Close to the IT corridor' },
    { name: 'MVP Colony', slug: '/mvp-colony', type: 'Central & established', growth: 'Established central area with little new land' },
    { name: 'Seethammadhara', slug: '/localities/seethammadhara', type: 'Central & established', growth: 'Schools, colleges and hospitals close by' },
    { name: 'Visalakshi Nagar', slug: '/localities/visalakshi-nagar', type: 'Residential', growth: 'Close to the beach road' },
    { name: 'Gajuwaka', slug: '/gajuwaka', type: 'Industrial & commercial', growth: 'Vizag Steel Plant, the port and industrial jobs' },
    { name: 'Duvvada', slug: '/localities/duvvada', type: 'Railway & SEZ', growth: 'Visakhapatnam SEZ and the steel plant' },
    { name: 'Pendurthi', slug: '/localities/pendurthi', type: 'Lower-priced suburb', growth: 'Railway station and road links' },
    { name: 'Thagarapuvalasa', slug: '/localities/thagarapuvalasa', type: 'Student hostels', growth: 'Colleges nearby, including ANITS' },
    { name: 'Bheemunipatnam', slug: '/localities/bheemunipatnam', type: 'Coastal town', growth: 'The beach road and the new airport' },
    { name: 'Bhogapuram', slug: '/localities/bhogapuram', type: 'Plots near the airport', growth: 'New Bhogapuram international airport' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <SEOHead
        title="Vizag Localities Directory | Top Property Areas in Visakhapatnam"
        description="Areas of Visakhapatnam with live property listings: Madhurawada, Yendada, Rushikonda, Gajuwaka, Thagarapuvalasa and more, with what drives demand in each."
        canonicalUrl={canonicalUrl}
        url={canonicalUrl}
        keywords="vizag localities, top areas in vizag, property in vizag localities, madhurawada, yendada, rushikonda"
      />

      <section className="bg-gradient-to-r from-slate-900 via-primary-900 to-indigo-950 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-accent-400 text-xs md:text-sm font-bold uppercase tracking-wider mb-2">
            <MapPin className="w-4 h-4" /> Locality Guide
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">
            Visakhapatnam Localities Directory
          </h1>
          <p className="text-base md:text-lg text-gray-200 max-w-3xl leading-relaxed">
            Discover the best neighborhoods, IT corridors, coastal beach belts, and emerging growth areas in Visakhapatnam.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {localities.map(loc => (
            <div key={loc.name} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-primary-50 text-primary-700 text-xs font-extrabold px-3 py-1 rounded-full border border-primary-200">
                    {loc.type}
                  </span>
                  
                </div>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">{loc.name}</h2>
                <p className="text-xs text-gray-600 mb-2">What drives demand: {loc.growth}</p>
              </div>

              <Link
                to={loc.slug}
                className="w-full mt-4 bg-gray-50 hover:bg-primary-600 hover:text-white text-gray-900 font-bold py-2.5 rounded-xl text-xs text-center border border-gray-200 transition-all flex items-center justify-center gap-1"
              >
                Explore {loc.name} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
