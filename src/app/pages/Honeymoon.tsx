import { Link } from "react-router";
import { Heart, Star, Clock, MapPin, CheckCircle, Sparkles } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const honeymoonPackages = [
  {
    id: 1,
    title: "Maldives Romance Retreat",
    image: "https://images.unsplash.com/photo-1614506660579-c6c478e2f349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxNYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeSUyMHZhY2F0aW9ufGVufDF8fHx8MTc3OTgxMjI1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "6N/7D", rating: 5.0, reviews: 204,
    price: "₹1,19,999", original: "₹1,44,999", location: "Maldives",
    includes: ["Private Villa", "Candlelight Dinner", "Couple Spa", "Sunset Cruise", "Snorkeling", "Seaplane Transfer"],
    highlight: "Most Popular",
    desc: "The ultimate romantic escape — your own private overwater villa, candlelit beach dinners, and turquoise waters that stretch to the horizon.",
  },
  {
    id: 2,
    title: "Paris Love Story",
    image: "https://images.unsplash.com/photo-1767277680043-1af1367b726f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxFdXJvcGUlMjB0b3VyJTIwdHJhdmVsJTIwUGFyaXN8ZW58MXx8fHwxNzc5ODEyMjUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "7N/8D", rating: 4.9, reviews: 156,
    price: "₹1,54,999", original: "₹1,89,999", location: "Paris, France",
    includes: ["Flights", "5-Star Hotel", "Eiffel Tower Dinner", "Seine River Cruise", "Wine Tasting", "Versailles Day Trip"],
    highlight: "Romantic",
    desc: "Paris — the city of love — awaits with its timeless charm, romantic boulevards, and that magical view of the Eiffel Tower at night.",
  },
  {
    id: 3,
    title: "Bali Bliss Honeymoon",
    image: "https://images.unsplash.com/photo-1679250484950-53c332cc4643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxCYWxpJTIwSW5kb25lc2lhJTIwdGVtcGxlJTIwdHJhdmVsfGVufDF8fHx8MTc3OTgxMjI1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "5N/6D", rating: 4.8, reviews: 178,
    price: "₹64,999", original: "₹79,999", location: "Bali, Indonesia",
    includes: ["Flights", "Private Pool Villa", "All Meals", "Couple Spa", "Temple Tour", "Rice Terrace Walk"],
    highlight: "Exotic",
    desc: "Awaken your senses in the Island of the Gods — private pool villas, lush rice terraces, ancient temples, and the warmth of Balinese hospitality.",
  },
  {
    id: 4,
    title: "Dubai Luxury Honeymoon",
    image: "https://images.unsplash.com/photo-1553195028-eef77bb016cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxEdWJhaSUyMGNpdHklMjBza3lsaW5lJTIwdG91cmlzbXxlbnwxfHx8fDE3Nzk4MTIyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "5N/6D", rating: 4.8, reviews: 134,
    price: "₹84,999", original: "₹1,04,999", location: "Dubai, UAE",
    includes: ["Flights", "Luxury Hotel", "Breakfast & Dinner", "Yacht Dinner", "Desert Safari", "Shopping Tour"],
    highlight: "Glamorous",
    desc: "Begin your forever in the most glamorous city in the world — sky-high suites, private yacht dinners, and unforgettable desert sunsets.",
  },
];

const whyHoneymoon = [
  { title: "Dedicated Honeymoon Specialist", desc: "Our experts design every detail exclusively for newlyweds" },
  { title: "Surprise Arrangements", desc: "Rose petal setups, cakes, and candlelit dinners on arrival" },
  { title: "Privacy & Exclusivity", desc: "Private villas, exclusive dining — just the two of you" },
  { title: "24/7 Couple Support", desc: "Round-the-clock assistance throughout your honeymoon" },
];

export function Honeymoon() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1614505241347-7f4765c1035e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeSUyMHZhY2F0aW9ufGVufDF8fHx8MTc3OTgxMjI1MXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Honeymoon hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto py-20">
          <div className="flex items-center justify-center gap-2 mb-5">
            <Heart size={20} className="text-[#f97316] fill-[#f97316]" />
            <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">For Newlyweds</span>
            <Heart size={20} className="text-[#f97316] fill-[#f97316]" />
          </div>
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-5">
            Begin Your Forever<br />
            <span className="text-[#f97316]">In Paradise</span>
          </h1>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Exclusively crafted honeymoon experiences for couples who want nothing but the best. Every detail thoughtfully planned, every moment unforgettably yours.
          </p>
          <a
            href="#packages"
            className="inline-flex items-center gap-2 bg-[#f97316] text-white px-10 py-4 rounded-full font-bold hover:bg-[#ea6c0a] transition-colors shadow-xl"
          >
            <Sparkles size={18} />
            Explore Honeymoon Packages
          </a>
          <div className="flex items-center justify-center gap-2 mt-5 text-sm text-white/60">
            <Link to="/" className="hover:text-[#f97316] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#f97316]">Honeymoon</span>
          </div>
        </div>
      </section>

      {/* Why Choose Our Honeymoon */}
      <section className="py-14 bg-pink-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyHoneymoon.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-pink-100">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart size={20} className="text-[#f97316] fill-[#f97316]" />
                </div>
                <h4 className="text-[#1a3c5e] font-bold text-sm mb-2">{item.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Love Is In The Air</span>
            <h2 className="text-[#1a3c5e] text-4xl font-bold mt-2">Honeymoon Collections</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">Exquisitely curated for newlyweds — because your first trip together deserves to be extraordinary</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {honeymoonPackages.map((pkg) => (
              <div key={pkg.id} className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow border border-gray-100">
                <div className="flex flex-col md:flex-row">
                  <div className="relative md:w-2/5 overflow-hidden">
                    <ImageWithFallback
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#f97316] text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                        <Heart size={10} className="fill-white" /> {pkg.highlight}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 p-7">
                    <div className="flex items-center gap-1 text-gray-400 text-xs mb-1"><MapPin size={11} />{pkg.location}</div>
                    <h3 className="text-[#1a3c5e] text-xl font-bold mb-2">{pkg.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">{pkg.desc}</p>
                    <div className="flex items-center gap-4 text-sm mb-4">
                      <div className="flex items-center gap-1">
                        <Star size={13} className="text-yellow-400 fill-yellow-400" />
                        <span className="font-bold text-gray-700">{pkg.rating}</span>
                        <span className="text-gray-400">({pkg.reviews})</span>
                      </div>
                      <span className="flex items-center gap-1 text-gray-500"><Clock size={13} />{pkg.duration}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 mb-5">
                      {pkg.includes.map((item) => (
                        <div key={item} className="flex items-center gap-1.5 text-xs text-gray-600">
                          <CheckCircle size={12} className="text-[#f97316] flex-shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-end justify-between pt-4 border-t border-gray-100">
                      <div>
                        <div className="text-gray-400 text-xs line-through">{pkg.original}</div>
                        <div className="text-[#f97316] font-bold text-xl">{pkg.price}</div>
                        <div className="text-gray-400 text-xs">per couple</div>
                      </div>
                      <Link
                        to="/contact"
                        className="bg-[#f97316] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-[#ea6c0a] transition-colors shadow-md flex items-center gap-2"
                      >
                        <Heart size={14} /> Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Honeymoon CTA */}
      <section className="py-20 bg-gradient-to-br from-[#f97316] to-[#e8680a]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Heart size={40} className="text-white fill-white mx-auto mb-5 opacity-80" />
          <h2 className="text-white text-4xl font-bold mb-4">Create Your Dream Honeymoon</h2>
          <p className="text-white/80 text-lg mb-8">
            Don't see what you're looking for? Our honeymoon specialists will design a completely bespoke itinerary just for you — within your budget and beyond your imagination.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#f97316] px-10 py-4 rounded-full font-bold hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            Talk to a Honeymoon Specialist
          </Link>
        </div>
      </section>
    </div>
  );
}
