import { useState } from "react";
import { Link } from "react-router";
import {
  MapPin, Star, Clock, Users, Shield, Award, HeadphonesIcon, Wallet,
  ChevronRight, Quote, ArrowRight, CheckCircle, Globe, Heart
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const destinations = [
  {
    id: 1,
    name: "Maldives",
    image: "https://images.unsplash.com/photo-1666203395124-df1f3416c3e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxNYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeSUyMHZhY2F0aW9ufGVufDF8fHx8MTc3OTgxMjI1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    tours: 18,
    tag: "Trending",
  },
  {
    id: 2,
    name: "Dubai",
    image: "https://images.unsplash.com/photo-1553195028-eef77bb016cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxEdWJhaSUyMGNpdHklMjBza3lsaW5lJTIwdG91cmlzbXxlbnwxfHx8fDE3Nzk4MTIyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tours: 24,
    tag: "Popular",
  },
  {
    id: 3,
    name: "Paris",
    image: "https://images.unsplash.com/photo-1589390512069-6d5abbccb0f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxFdXJvcGUlMjB0b3VyJTIwdHJhdmVsJTIwUGFyaXN8ZW58MXx8fHwxNzc5ODEyMjUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    tours: 15,
    tag: "Romantic",
  },
  {
    id: 4,
    name: "Bali",
    image: "https://images.unsplash.com/photo-1679250484950-53c332cc4643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxCYWxpJTIwSW5kb25lc2lhJTIwdGVtcGxlJTIwdHJhdmVsfGVufDF8fHx8MTc3OTgxMjI1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    tours: 20,
    tag: "Exotic",
  },
  {
    id: 5,
    name: "Adventure",
    image: "https://images.unsplash.com/photo-1603741614953-4187ed84cc50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHRyZWtraW5nJTIwYWR2ZW50dXJlJTIwdG91cnN8ZW58MXx8fHwxNzc5ODEyMjQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    tours: 12,
    tag: "Adventure",
  },
  {
    id: 6,
    name: "Beach Escapes",
    image: "https://images.unsplash.com/photo-1761662864957-09f73d280793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBkZXN0aW5hdGlvbnMlMjBleG90aWMlMjBiZWFjaHxlbnwxfHx8fDE3Nzk4MTIyNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tours: 22,
    tag: "Beach",
  },
];

const packages = [
  {
    id: 1,
    title: "Maldives Luxury Escape",
    image: "https://images.unsplash.com/photo-1614506660579-c6c478e2f349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxNYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeSUyMHZhY2F0aW9ufGVufDF8fHx8MTc3OTgxMjI1MXww&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "5 Nights / 6 Days",
    rating: 4.9,
    reviews: 128,
    price: "₹89,999",
    original: "₹1,09,999",
    location: "Maldives",
    badge: "Best Seller",
    includes: ["Flights", "Hotel", "Meals", "Transfers"],
  },
  {
    id: 2,
    title: "Dubai Delight Package",
    image: "https://images.unsplash.com/photo-1773829126358-1e5f4e5aa532?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxEdWJhaSUyMGNpdHklMjBza3lsaW5lJTIwdG91cmlzbXxlbnwxfHx8fDE3Nzk4MTIyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "4 Nights / 5 Days",
    rating: 4.8,
    reviews: 95,
    price: "₹59,999",
    original: "₹74,999",
    location: "Dubai, UAE",
    badge: "Trending",
    includes: ["Flights", "Hotel", "Breakfast", "City Tour"],
  },
  {
    id: 3,
    title: "Paris Romantic Getaway",
    image: "https://images.unsplash.com/photo-1705506116736-b331bc5f7297?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxFdXJvcGUlMjB0b3VyJTIwdHJhdmVsJTIwUGFyaXN8ZW58MXx8fHwxNzc5ODEyMjUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "6 Nights / 7 Days",
    rating: 4.7,
    reviews: 76,
    price: "₹1,29,999",
    original: "₹1,54,999",
    location: "Paris, France",
    badge: "Romantic",
    includes: ["Flights", "Hotel", "Breakfast", "Eiffel Tour"],
  },
  {
    id: 4,
    title: "Bali Cultural Explorer",
    image: "https://images.unsplash.com/photo-1581665334521-ac9a6f6b4be1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWxpJTIwSW5kb25lc2lhJTIwdGVtcGxlJTIwdHJhdmVsfGVufDF8fHx8MTc3OTgxMjI1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "5 Nights / 6 Days",
    rating: 4.8,
    reviews: 112,
    price: "₹45,999",
    original: "₹57,999",
    location: "Bali, Indonesia",
    badge: "Popular",
    includes: ["Flights", "Resort", "All Meals", "Spa"],
  },
];

const testimonials = [
  {
    id: 1,
    name: "Priya & Rahul Sharma",
    trip: "Maldives Honeymoon",
    rating: 5,
    review: "Absolutely magical experience! Your Holidays took care of every single detail. From the overwater bungalow to the sunset dinner on the beach — it was pure perfection. Highly recommend for honeymoon couples!",
    avatar: "PR",
  },
  {
    id: 2,
    name: "Anita Desai",
    trip: "Dubai Family Trip",
    rating: 5,
    review: "We traveled as a family of 5 and everything was seamlessly organized. The kids loved every moment and we had zero stress throughout the trip. The team was always available for any queries.",
    avatar: "AD",
  },
  {
    id: 3,
    name: "Vikram Nair",
    trip: "Europe Grand Tour",
    rating: 5,
    review: "14 days across 5 countries and not a single hiccup! The itinerary was perfectly balanced — sightseeing, leisure time, local cuisine recommendations. A dream trip that became a reality.",
    avatar: "VN",
  },
];

const whyUs = [
  { icon: Award, title: "15+ Years Experience", desc: "Over a decade of crafting perfect travel experiences for thousands of happy travelers." },
  { icon: Wallet, title: "Best Price Guarantee", desc: "We promise the best rates. Found cheaper? We'll match it, no questions asked." },
  { icon: HeadphonesIcon, title: "24/7 Support", desc: "Our dedicated team is available round-the-clock to assist you before, during, and after your trip." },
  { icon: Shield, title: "Safe & Secure", desc: "Your safety is our priority. All trips are fully insured with trusted partners worldwide." },
  { icon: Globe, title: "100+ Destinations", desc: "From tropical beaches to snowy mountains — we cover over 100 destinations across the globe." },
  { icon: Heart, title: "Personalised Tours", desc: "Every itinerary is crafted to match your preferences, budget, and travel style." },
];

const stats = [
  { value: "50,000+", label: "Happy Travelers" },
  { value: "100+", label: "Destinations" },
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Tour Packages" },
];

export function Home() {
  const [searchData, setSearchData] = useState({ destination: "", checkin: "", checkout: "", travelers: "2" });

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1614505241347-7f4765c1035e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeSUyMHZhY2F0aW9ufGVufDF8fHx8MTc3OTgxMjI1MXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Discover Your",
      highlight: "Dream Destination",
      sub: "Handcrafted holidays tailored just for you",
    },
  ];

  return (
    <div className="w-full">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <ImageWithFallback
          src={heroSlides[0].image}
          alt="Travel hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 text-center py-20">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm mb-6 border border-white/30">
            <span className="w-2 h-2 bg-[#f97316] rounded-full animate-pulse" />
            Trusted by 50,000+ Happy Travelers
          </div>
          <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
            {heroSlides[0].title}
            <br />
            <span className="text-[#f97316]">{heroSlides[0].highlight}</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl mb-10 max-w-xl mx-auto">
            {heroSlides[0].sub}
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="md:col-span-1">
                <label className="block text-xs text-gray-500 mb-1 text-left">Destination</label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-3 top-3 text-[#f97316]" />
                  <input
                    type="text"
                    placeholder="Where to go?"
                    value={searchData.destination}
                    onChange={(e) => setSearchData({ ...searchData, destination: e.target.value })}
                    className="w-full pl-8 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#f97316] transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1 text-left">Check In</label>
                <input
                  type="date"
                  value={searchData.checkin}
                  onChange={(e) => setSearchData({ ...searchData, checkin: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-[#f97316] transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1 text-left">Check Out</label>
                <input
                  type="date"
                  value={searchData.checkout}
                  onChange={(e) => setSearchData({ ...searchData, checkout: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-[#f97316] transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1 text-left">Travelers</label>
                <select
                  value={searchData.travelers}
                  onChange={(e) => setSearchData({ ...searchData, travelers: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-[#f97316] transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? "Person" : "People"}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4">
              <Link
                to="/packages"
                className="block w-full bg-[#f97316] text-white py-3.5 rounded-xl text-base font-bold hover:bg-[#ea6c0a] transition-colors shadow-md hover:shadow-lg text-center"
              >
                Search Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#1a3c5e] py-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s, i) => (
              <div key={i}>
                <div className="text-[#f97316] text-3xl font-bold">{s.value}</div>
                <div className="text-white/70 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Explore The World</span>
            <h2 className="text-[#1a3c5e] text-4xl font-bold mt-2">Popular Destinations</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">From pristine beaches to bustling cities — explore our most loved travel destinations</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <Link key={dest.id} to="/destinations" className="group relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3] block">
                <ImageWithFallback
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#f97316] text-white text-xs font-semibold px-3 py-1 rounded-full">{dest.tag}</span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end">
                  <div>
                    <h3 className="text-white text-xl font-bold">{dest.name}</h3>
                    <p className="text-white/80 text-sm">{dest.tours} Tours Available</p>
                  </div>
                  <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-[#f97316] transition-colors">
                    <ArrowRight size={16} className="text-white" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 border-2 border-[#1a3c5e] text-[#1a3c5e] px-8 py-3 rounded-full font-semibold hover:bg-[#1a3c5e] hover:text-white transition-colors"
            >
              View All Destinations <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PACKAGES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Best Deals</span>
            <h2 className="text-[#1a3c5e] text-4xl font-bold mt-2">Featured Tour Packages</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">Handpicked packages with the best value — inclusive of flights, stays, meals, and guided tours</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg) => (
              <Link key={pkg.id} to="/packages" className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <ImageWithFallback
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#f97316] text-white text-xs font-bold px-3 py-1 rounded-full">{pkg.badge}</span>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-xs font-bold text-gray-700">{pkg.rating}</span>
                      <span className="text-xs text-gray-400">({pkg.reviews})</span>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-1 text-gray-400 text-xs mb-1">
                    <MapPin size={11} /> {pkg.location}
                  </div>
                  <h3 className="text-[#1a3c5e] font-bold text-base mb-2 group-hover:text-[#f97316] transition-colors">{pkg.title}</h3>
                  <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
                    <Clock size={12} /> {pkg.duration}
                  </div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {pkg.includes.map((item) => (
                      <span key={item} className="flex items-center gap-0.5 text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                        <CheckCircle size={9} /> {item}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-end justify-between pt-3 border-t border-gray-100">
                    <div>
                      <div className="text-gray-400 text-xs line-through">{pkg.original}</div>
                      <div className="text-[#f97316] font-bold text-lg">{pkg.price}</div>
                      <div className="text-gray-400 text-xs">per person</div>
                    </div>
                    <div className="bg-[#1a3c5e] text-white text-xs font-semibold px-3 py-2 rounded-lg group-hover:bg-[#f97316] transition-colors">
                      View Deal
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 bg-[#f97316] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#ea6c0a] transition-colors shadow-md"
            >
              View All Packages <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Why Travel With Us</span>
            <h2 className="text-[#1a3c5e] text-4xl font-bold mt-2">Your Holidays, Our Passion</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">We go above and beyond to ensure every trip is a story worth telling</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyUs.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group">
                <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-[#f97316] transition-colors">
                  <item.icon size={24} className="text-[#f97316] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-[#1a3c5e] font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HONEYMOON BANNER */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1614506660579-c6c478e2f349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxNYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeSUyMHZhY2F0aW9ufGVufDF8fHx8MTc3OTgxMjI1MXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Honeymoon"
              className="w-full h-80 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a3c5e]/90 via-[#1a3c5e]/60 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-lg px-10 md:px-16">
                <div className="flex items-center gap-2 mb-4">
                  <Heart size={18} className="text-[#f97316] fill-[#f97316]" />
                  <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Special Package</span>
                </div>
                <h2 className="text-white text-4xl md:text-5xl font-bold mb-4">Honeymoon<br />Collections</h2>
                <p className="text-white/80 text-base mb-8">Start your forever with a journey like no other. Explore our exclusive honeymoon packages designed for couples.</p>
                <Link
                  to="/honeymoon"
                  className="inline-flex items-center gap-2 bg-[#f97316] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#ea6c0a] transition-colors shadow-lg"
                >
                  Explore Honeymoon Packages <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[#1a3c5e]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Happy Travelers</span>
            <h2 className="text-white text-4xl font-bold mt-2">What Our Clients Say</h2>
            <p className="text-white/60 mt-3">Real stories from real travelers who trusted us with their dreams</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-7 border border-white/20">
                <Quote size={32} className="text-[#f97316] mb-4 opacity-80" />
                <p className="text-white/80 text-sm leading-relaxed mb-6">{t.review}</p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-white/50 text-xs">{t.trip}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#f97316] to-[#e8680a]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-4">Ready for Your Next Adventure?</h2>
          <p className="text-white/80 text-lg mb-8">Let us craft the perfect trip for you. Talk to our travel experts today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/packages"
              className="bg-white text-[#f97316] px-8 py-4 rounded-full font-bold text-base hover:shadow-xl transition-all hover:-translate-y-0.5"
            >
              Browse Packages
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-base hover:bg-white hover:text-[#f97316] transition-colors"
            >
              Talk to an Expert
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
