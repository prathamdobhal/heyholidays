import { Link } from "react-router";
import { Award, Users, Globe, Heart, CheckCircle, Star, Phone } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const team = [
  { name: "Rajesh Mehta", role: "Founder & CEO", avatar: "RM", exp: "20 yrs experience" },
  { name: "Sunita Kapoor", role: "Head of Operations", avatar: "SK", exp: "15 yrs experience" },
  { name: "Arjun Patel", role: "Senior Travel Consultant", avatar: "AP", exp: "10 yrs experience" },
  { name: "Meera Joshi", role: "Honeymoon Specialist", avatar: "MJ", exp: "8 yrs experience" },
];

const milestones = [
  { year: "2009", event: "Founded in Mumbai with a vision to redefine travel" },
  { year: "2012", event: "Expanded to 25 international destinations" },
  { year: "2015", event: "Crossed 10,000 happy travelers milestone" },
  { year: "2018", event: "Launched exclusive honeymoon & group tour division" },
  { year: "2021", event: "Went digital-first with 24/7 online booking support" },
  { year: "2024", event: "50,000+ travelers and 100+ global destinations" },
];

export function About() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="relative bg-[#1a3c5e] py-24">
        <div className="absolute inset-0 opacity-10">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1603741614725-2fbf5db380e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtb3VudGFpbiUyMHRyZWtraW5nJTIwYWR2ZW50dXJlJTIwdG91cnN8ZW58MXx8fHwxNzc5ODEyMjQzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="About hero"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Know Us Better</span>
          <h1 className="text-white text-5xl font-bold mt-2 mb-4">About Your Holidays</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            We are a passionate team of travel enthusiasts dedicated to turning your dream vacations into unforgettable realities.
          </p>
          <div className="flex items-center justify-center gap-2 mt-5 text-sm text-white/60">
            <Link to="/" className="hover:text-[#f97316] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#f97316]">About Us</span>
          </div>
        </div>
      </div>

      {/* Who We Are */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1666203395124-df1f3416c3e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxNYWxkaXZlcyUyMHJlc29ydCUyMGx1eHVyeSUyMHZhY2F0aW9ufGVufDF8fHx8MTc3OTgxMjI1MXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="About"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#f97316] rounded-2xl p-6 shadow-xl text-white text-center">
                <div className="text-4xl font-bold">15+</div>
                <div className="text-sm mt-1">Years of Excellence</div>
              </div>
            </div>
            <div>
              <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Our Story</span>
              <h2 className="text-[#1a3c5e] text-4xl font-bold mt-2 mb-5">Crafting Memories Since 2009</h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Your Holidays was founded with a simple belief: every person deserves a holiday that feels personal, seamless, and extraordinary. What started as a small travel consultancy in Mumbai has grown into one of India's most trusted travel agencies, serving over 50,000 travelers across 100+ destinations.
              </p>
              <p className="text-gray-600 leading-relaxed mb-7">
                Our team of seasoned travel experts, destination specialists, and customer care professionals work together to create itineraries that are not just trips — but life-changing experiences. Whether it's a romantic honeymoon, a family adventure, a corporate retreat, or a solo backpacking journey, we handle every detail with precision and care.
              </p>
              <ul className="space-y-3 mb-8">
                {["IATA Accredited Travel Agency", "Award-Winning Service for 5 Consecutive Years", "Trusted by Top Corporates Across India", "Customized Packages for Every Budget"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700 text-sm">
                    <CheckCircle size={18} className="text-[#f97316] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#f97316] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#ea6c0a] transition-colors shadow-md"
              >
                Get in Touch <Phone size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Users, value: "50,000+", label: "Happy Travelers" },
              { icon: Globe, value: "100+", label: "Destinations" },
              { icon: Award, value: "15+", label: "Industry Awards" },
              { icon: Star, value: "4.9/5", label: "Average Rating" },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <s.icon size={22} className="text-[#f97316]" />
                </div>
                <div className="text-[#1a3c5e] text-3xl font-bold">{s.value}</div>
                <div className="text-gray-500 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Our Journey</span>
            <h2 className="text-[#1a3c5e] text-4xl font-bold mt-2">Milestones That Define Us</h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-0.5 bg-gray-200" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div key={i} className={`flex items-center gap-8 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm inline-block max-w-xs">
                      <div className="text-[#f97316] font-bold text-lg">{m.year}</div>
                      <p className="text-gray-600 text-sm mt-1">{m.event}</p>
                    </div>
                  </div>
                  <div className="w-5 h-5 bg-[#f97316] rounded-full border-4 border-white shadow-md flex-shrink-0 z-10" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">The People Behind It</span>
            <h2 className="text-[#1a3c5e] text-4xl font-bold mt-2">Meet Our Team</h2>
            <p className="text-gray-500 mt-3">Passionate travel experts committed to making your journeys extraordinary</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {team.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 text-center shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
                <div className="w-20 h-20 bg-gradient-to-br from-[#1a3c5e] to-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-5">
                  {member.avatar}
                </div>
                <h3 className="text-[#1a3c5e] font-bold text-base">{member.name}</h3>
                <p className="text-[#f97316] text-sm font-medium mt-1">{member.role}</p>
                <p className="text-gray-400 text-xs mt-2">{member.exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#1a3c5e]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-10 border border-white/20">
              <div className="w-12 h-12 bg-[#f97316] rounded-xl flex items-center justify-center mb-6">
                <Heart size={22} className="text-white" />
              </div>
              <h3 className="text-white text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-white/70 leading-relaxed">
                To provide exceptional, personalized travel experiences that inspire and delight our clients — making every journey a treasure trove of lifelong memories. We are committed to responsible travel that benefits local communities and preserves the beauty of our destinations.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-10 border border-white/20">
              <div className="w-12 h-12 bg-[#f97316] rounded-xl flex items-center justify-center mb-6">
                <Globe size={22} className="text-white" />
              </div>
              <h3 className="text-white text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-white/70 leading-relaxed">
                To become India's most loved and trusted travel company — recognized globally for our dedication to creating extraordinary travel experiences, our innovation in service delivery, and our unwavering commitment to customer happiness and sustainable tourism.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
