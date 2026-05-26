import { useState } from "react";
import { Link } from "react-router";
import { MapPin, ArrowRight, Search } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const allDestinations = [
  { id: 1, name: "Maldives", country: "Indian Ocean", region: "Asia", tours: 18, tag: "Beach", image: "https://images.unsplash.com/photo-1666203395124-df1f3416c3e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxNYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeSUyMHZhY2F0aW9ufGVufDF8fHx8MTc3OTgxMjI1MXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: 2, name: "Dubai", country: "UAE", region: "Middle East", tours: 24, tag: "City", image: "https://images.unsplash.com/photo-1553195028-eef77bb016cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxEdWJhaSUyMGNpdHklMjBza3lsaW5lJTIwdG91cmlzbXxlbnwxfHx8fDE3Nzk4MTIyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: 3, name: "Paris", country: "France", region: "Europe", tours: 15, tag: "Romantic", image: "https://images.unsplash.com/photo-1589390512069-6d5abbccb0f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxFdXJvcGUlMjB0b3VyJTIwdHJhdmVsJTIwUGFyaXN8ZW58MXx8fHwxNzc5ODEyMjUxfDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: 4, name: "Bali", country: "Indonesia", region: "Asia", tours: 20, tag: "Culture", image: "https://images.unsplash.com/photo-1679250484950-53c332cc4643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxCYWxpJTIwSW5kb25lc2lhJTIwdGVtcGxlJTIwdHJhdmVsfGVufDF8fHx8MTc3OTgxMjI1Mnww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: 5, name: "Swiss Alps", country: "Switzerland", region: "Europe", tours: 12, tag: "Adventure", image: "https://images.unsplash.com/photo-1709118281616-2206cb3e3b78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb3VudGFpbiUyMHRyZWtraW5nJTIwYWR2ZW50dXJlJTIwdG91cnN8ZW58MXx8fHwxNzc5ODEyMjQzfDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: 6, name: "Thailand", country: "Thailand", region: "Asia", tours: 22, tag: "Beach", image: "https://images.unsplash.com/photo-1775132679020-d51dda3683dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx0cmF2ZWwlMjBkZXN0aW5hdGlvbnMlMjBleG90aWMlMjBiZWFjaHxlbnwxfHx8fDE3Nzk4MTIyNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: 7, name: "Himalayan Trek", country: "Nepal/India", region: "Asia", tours: 8, tag: "Adventure", image: "https://images.unsplash.com/photo-1603741614953-4187ed84cc50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHRyZWtraW5nJTIwYWR2ZW50dXJlJTIwdG91cnN8ZW58MXx8fHwxNzc5ODEyMjQzfDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: 8, name: "Dubai Marina", country: "UAE", region: "Middle East", tours: 16, tag: "Luxury", image: "https://images.unsplash.com/photo-1773829126358-1e5f4e5aa532?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxEdWJhaSUyMGNpdHklMjBza3lsaW5lJTIwdG91cmlzbXxlbnwxfHx8fDE3Nzk4MTIyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: 9, name: "Maldives Overwater", country: "Indian Ocean", region: "Asia", tours: 10, tag: "Luxury", image: "https://images.unsplash.com/photo-1758717152007-6a2eb7299409?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxNYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeSUyMHZhY2F0aW9ufGVufDF8fHx8MTc3OTgxMjI1MXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: 10, name: "Paris Streets", country: "France", region: "Europe", tours: 9, tag: "Romantic", image: "https://images.unsplash.com/photo-1767277680043-1af1367b726f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxFdXJvcGUlMjB0b3VyJTIwdHJhdmVsJTIwUGFyaXN8ZW58MXx8fHwxNzc5ODEyMjUxfDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: 11, name: "Bali Temples", country: "Indonesia", region: "Asia", tours: 14, tag: "Culture", image: "https://images.unsplash.com/photo-1581665334521-ac9a6f6b4be1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWxpJTIwSW5kb25lc2lhJTIwdGVtcGxlJTIwdHJhdmVsfGVufDF8fHx8MTc3OTgxMjI1Mnww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: 12, name: "Beach Paradise", country: "Multiple", region: "Global", tours: 30, tag: "Beach", image: "https://images.unsplash.com/photo-1660207766758-a2e5985005ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHx0cmF2ZWwlMjBkZXN0aW5hdGlvbnMlMjBleG90aWMlMjBiZWFjaHxlbnwxfHx8fDE3Nzk4MTIyNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080" },
];

const regions = ["All", "Asia", "Europe", "Middle East", "Global"];
const tags = ["All", "Beach", "City", "Romantic", "Adventure", "Culture", "Luxury"];

export function Destinations() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All");
  const [tag, setTag] = useState("All");

  const filtered = allDestinations.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.country.toLowerCase().includes(search.toLowerCase());
    const matchRegion = region === "All" || d.region === region;
    const matchTag = tag === "All" || d.tag === tag;
    return matchSearch && matchRegion && matchTag;
  });

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-[#1a3c5e] py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Explore The World</span>
          <h1 className="text-white text-5xl font-bold mt-2 mb-4">Our Destinations</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">From tropical paradises to ancient cities — explore over 100 destinations we expertly cover</p>
          <div className="flex items-center justify-center gap-2 mt-5 text-sm text-white/60">
            <Link to="/" className="hover:text-[#f97316] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#f97316]">Destinations</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-100 sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search destinations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-colors"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {regions.map((r) => (
                <button
                  key={r}
                  onClick={() => setRegion(r)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${region === r ? "bg-[#1a3c5e] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="flex gap-2 flex-wrap">
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setTag(t)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${tag === t ? "bg-[#f97316] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-gray-500 text-sm mb-7">{filtered.length} destinations found</p>
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No destinations match your search.</p>
              <button onClick={() => { setSearch(""); setRegion("All"); setTag("All"); }} className="mt-4 text-[#f97316] font-medium hover:underline">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((dest) => (
                <div key={dest.id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <ImageWithFallback
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#f97316] text-white text-xs font-bold px-3 py-1 rounded-full">{dest.tag}</span>
                    </div>
                    <div className="absolute bottom-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-[#f97316] transition-colors">
                      <ArrowRight size={14} className="text-white" />
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-1 text-gray-400 text-xs mb-1">
                      <MapPin size={11} /> {dest.country}
                    </div>
                    <h3 className="text-[#1a3c5e] font-bold text-base group-hover:text-[#f97316] transition-colors">{dest.name}</h3>
                    <p className="text-gray-500 text-xs mt-1">{dest.tours} Tours Available</p>
                    <Link
                      to="/packages"
                      className="mt-3 block text-center text-sm font-semibold text-[#f97316] border border-[#f97316] py-2 rounded-lg hover:bg-[#f97316] hover:text-white transition-colors"
                    >
                      View Tours
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
