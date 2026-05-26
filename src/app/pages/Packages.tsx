import { useState } from "react";
import { Link } from "react-router";
import { MapPin, Star, Clock, CheckCircle, Users, Filter } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const allPackages = [
  {
    id: 1,
    title: "Maldives Luxury Escape",
    image: "https://images.unsplash.com/photo-1614506660579-c6c478e2f349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxNYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeSUyMHZhY2F0aW9ufGVufDF8fHx8MTc3OTgxMjI1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "5N/6D", nights: 5, rating: 4.9, reviews: 128,
    price: "₹89,999", original: "₹1,09,999", location: "Maldives",
    badge: "Best Seller", category: "Beach", type: "International",
    includes: ["Flights", "Overwater Villa", "All Meals", "Snorkeling", "Sunset Cruise"],
    desc: "Indulge in the ultimate luxury escape with private overwater bungalows, crystal-clear lagoons, and world-class dining.",
  },
  {
    id: 2,
    title: "Dubai Delight Package",
    image: "https://images.unsplash.com/photo-1773829126358-1e5f4e5aa532?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxEdWJhaSUyMGNpdHklMjBza3lsaW5lJTIwdG91cmlzbXxlbnwxfHx8fDE3Nzk4MTIyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "4N/5D", nights: 4, rating: 4.8, reviews: 95,
    price: "₹59,999", original: "₹74,999", location: "Dubai, UAE",
    badge: "Trending", category: "City", type: "International",
    includes: ["Flights", "4-Star Hotel", "Breakfast", "City Tour", "Desert Safari"],
    desc: "Experience the dazzling city of gold — from Burj Khalifa to desert safaris and luxury shopping malls.",
  },
  {
    id: 3,
    title: "Paris Romantic Getaway",
    image: "https://images.unsplash.com/photo-1705506116736-b331bc5f7297?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxFdXJvcGUlMjB0b3VyJTIwdHJhdmVsJTIwUGFyaXN8ZW58MXx8fHwxNzc5ODEyMjUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "6N/7D", nights: 6, rating: 4.7, reviews: 76,
    price: "₹1,29,999", original: "₹1,54,999", location: "Paris, France",
    badge: "Romantic", category: "Romantic", type: "International",
    includes: ["Flights", "Boutique Hotel", "Breakfast", "Eiffel Tower Tour", "Seine Cruise"],
    desc: "Fall in love all over again in the City of Light — cobblestone streets, fine cuisine, and iconic landmarks await.",
  },
  {
    id: 4,
    title: "Bali Cultural Explorer",
    image: "https://images.unsplash.com/photo-1581665334521-ac9a6f6b4be1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWxpJTIwSW5kb25lc2lhJTIwdGVtcGxlJTIwdHJhdmVsfGVufDF8fHx8MTc3OTgxMjI1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "5N/6D", nights: 5, rating: 4.8, reviews: 112,
    price: "₹45,999", original: "₹57,999", location: "Bali, Indonesia",
    badge: "Popular", category: "Culture", type: "International",
    includes: ["Flights", "Resort", "All Meals", "Temple Tours", "Spa Treatment"],
    desc: "Immerse yourself in Bali's rich culture — ancient temples, lush rice terraces, and traditional dance performances.",
  },
  {
    id: 5,
    title: "Himalayan Trek Adventure",
    image: "https://images.unsplash.com/photo-1603741614953-4187ed84cc50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHRyZWtraW5nJTIwYWR2ZW50dXJlJTIwdG91cnN8ZW58MXx8fHwxNzc5ODEyMjQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "7N/8D", nights: 7, rating: 4.9, reviews: 63,
    price: "₹35,999", original: "₹44,999", location: "Himalayas, Nepal",
    badge: "Adventure", category: "Adventure", type: "International",
    includes: ["Transport", "Camp Stay", "All Meals", "Expert Guide", "Equipment"],
    desc: "Conquer the mighty Himalayas on an expertly guided trekking expedition through stunning landscapes.",
  },
  {
    id: 6,
    title: "Maldives Overwater Retreat",
    image: "https://images.unsplash.com/photo-1758717152007-6a2eb7299409?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxNYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeSUyMHZhY2F0aW9ufGVufDF8fHx8MTc3OTgxMjI1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "3N/4D", nights: 3, rating: 5.0, reviews: 47,
    price: "₹69,999", original: "₹85,999", location: "Maldives",
    badge: "Luxury", category: "Beach", type: "International",
    includes: ["Flights", "Overwater Bungalow", "Full Board", "Diving", "Spa"],
    desc: "A short but extraordinary stay in a glass-floor overwater bungalow surrounded by the Indian Ocean.",
  },
  {
    id: 7,
    title: "Dubai Night & Glamour",
    image: "https://images.unsplash.com/photo-1621073831231-faa453d28112?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxEdWJhaSUyMGNpdHklMjBza3lsaW5lJTIwdG91cmlzbXxlbnwxfHx8fDE3Nzk4MTIyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "5N/6D", nights: 5, rating: 4.6, reviews: 84,
    price: "₹74,999", original: "₹89,999", location: "Dubai, UAE",
    badge: "City", category: "City", type: "International",
    includes: ["Flights", "5-Star Hotel", "Breakfast", "Yacht Cruise", "Dubai Frame"],
    desc: "Witness Dubai's spectacular skyline glittering by night — luxury hotels, rooftop dining, and a private yacht experience.",
  },
  {
    id: 8,
    title: "Thailand Beach Bliss",
    image: "https://images.unsplash.com/photo-1775132679020-d51dda3683dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx0cmF2ZWwlMjBkZXN0aW5hdGlvbnMlMjBleG90aWMlMjBiZWFjaHxlbnwxfHx8fDE3Nzk4MTIyNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "6N/7D", nights: 6, rating: 4.7, reviews: 99,
    price: "₹49,999", original: "₹61,999", location: "Phuket, Thailand",
    badge: "Beach", category: "Beach", type: "International",
    includes: ["Flights", "Beach Resort", "Breakfast", "Island Hopping", "Thai Massage"],
    desc: "Relax on Phuket's pristine beaches, explore hidden islands, and indulge in authentic Thai cuisine.",
  },
];

const categories = ["All", "Beach", "City", "Romantic", "Adventure", "Culture"];
const types = ["All", "International", "Domestic"];

export function Packages() {
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("popular");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered = allPackages
    .filter((p) => (category === "All" || p.category === category) && (type === "All" || p.type === type))
    .sort((a, b) => sort === "price-low" ? parseInt(a.price.replace(/[^0-9]/g, "")) - parseInt(b.price.replace(/[^0-9]/g, "")) : sort === "price-high" ? parseInt(b.price.replace(/[^0-9]/g, "")) - parseInt(a.price.replace(/[^0-9]/g, "")) : b.reviews - a.reviews);

  const pkg = selected ? allPackages.find((p) => p.id === selected) : null;

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-[#1a3c5e] py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Best Deals</span>
          <h1 className="text-white text-5xl font-bold mt-2 mb-4">Tour Packages</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">Curated itineraries with everything included — flights, stays, meals, sightseeing, and more</p>
          <div className="flex items-center justify-center gap-2 mt-5 text-sm text-white/60">
            <Link to="/" className="hover:text-[#f97316] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#f97316]">Tour Packages</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-100 sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            <div className="flex items-center gap-1 text-gray-500 text-sm mr-2"><Filter size={14} /> Filter:</div>
            {categories.map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${category === c ? "bg-[#f97316] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{c}</button>
            ))}
          </div>
          <div className="flex gap-3 items-center">
            {types.map((t) => (
              <button key={t} onClick={() => setType(t)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${type === t ? "bg-[#1a3c5e] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{t}</button>
            ))}
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#f97316]">
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Package Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-gray-500 text-sm mb-7">{filtered.length} packages found</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <div key={p.id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <ImageWithFallback src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#f97316] text-white text-xs font-bold px-3 py-1 rounded-full">{p.badge}</span>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-xs font-bold text-gray-700">{p.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-1 text-gray-400 text-xs mb-1"><MapPin size={11} />{p.location}</div>
                  <h3 className="text-[#1a3c5e] font-bold text-base mb-1 group-hover:text-[#f97316] transition-colors">{p.title}</h3>
                  <div className="flex items-center gap-3 text-gray-400 text-xs mb-3">
                    <span className="flex items-center gap-1"><Clock size={11} />{p.duration}</span>
                    <span className="flex items-center gap-1"><Users size={11} />{p.reviews} reviews</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {p.includes.slice(0, 3).map((item) => (
                      <span key={item} className="flex items-center gap-0.5 text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                        <CheckCircle size={9} />{item}
                      </span>
                    ))}
                    {p.includes.length > 3 && <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">+{p.includes.length - 3} more</span>}
                  </div>
                  <div className="flex items-end justify-between pt-3 border-t border-gray-100">
                    <div>
                      <div className="text-gray-400 text-xs line-through">{p.original}</div>
                      <div className="text-[#f97316] font-bold text-lg">{p.price}</div>
                      <div className="text-gray-400 text-xs">per person</div>
                    </div>
                    <button
                      onClick={() => setSelected(p.id)}
                      className="bg-[#1a3c5e] text-white text-xs font-semibold px-4 py-2.5 rounded-lg group-hover:bg-[#f97316] transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Detail Modal */}
      {pkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <ImageWithFallback src={pkg.image} alt={pkg.title} className="w-full h-64 object-cover rounded-t-3xl" />
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors text-lg">×</button>
              <div className="absolute top-4 left-4">
                <span className="bg-[#f97316] text-white text-xs font-bold px-3 py-1.5 rounded-full">{pkg.badge}</span>
              </div>
            </div>
            <div className="p-7">
              <div className="flex items-center gap-1 text-gray-400 text-sm mb-1"><MapPin size={13} />{pkg.location}</div>
              <h2 className="text-[#1a3c5e] text-2xl font-bold mb-3">{pkg.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">{pkg.desc}</p>
              <div className="flex items-center gap-4 mb-5">
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-bold">{pkg.rating}</span>
                  <span className="text-gray-400 text-sm">({pkg.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-gray-500 text-sm"><Clock size={13} />{pkg.duration}</div>
              </div>
              <div className="mb-6">
                <h4 className="text-[#1a3c5e] font-bold mb-3">Package Includes:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {pkg.includes.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle size={15} className="text-[#f97316]" />{item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-end justify-between pt-5 border-t border-gray-100">
                <div>
                  <div className="text-gray-400 text-sm line-through">{pkg.original}</div>
                  <div className="text-[#f97316] font-bold text-2xl">{pkg.price}</div>
                  <div className="text-gray-400 text-xs">per person</div>
                </div>
                <Link to="/contact" onClick={() => setSelected(null)} className="bg-[#f97316] text-white px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#ea6c0a] transition-colors shadow-md">
                  Book This Package
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
