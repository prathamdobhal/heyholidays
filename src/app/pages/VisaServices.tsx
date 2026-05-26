import { Link } from "react-router";
import { CheckCircle, Clock, FileText, Globe, Shield, Users, Phone, AlertCircle } from "lucide-react";

const visaTypes = [
  {
    country: "UAE (Dubai)",
    flag: "🇦🇪",
    types: ["Tourist Visa – 30 Days", "Tourist Visa – 60 Days", "Transit Visa – 96 Hours"],
    processing: "3-5 Business Days",
    fee: "From ₹3,500",
    docs: ["Valid Passport (6+ months)", "Passport-size Photos", "Return Flight Tickets", "Hotel Booking"],
  },
  {
    country: "Thailand",
    flag: "🇹🇭",
    types: ["Tourist Visa on Arrival", "E-Visa – 60 Days", "Multiple Entry Visa"],
    processing: "2-4 Business Days",
    fee: "From ₹2,800",
    docs: ["Valid Passport", "Passport Photos", "Bank Statement", "Travel Itinerary"],
  },
  {
    country: "Indonesia (Bali)",
    flag: "🇮🇩",
    types: ["Visa on Arrival", "E-Visa – 30 Days", "Tourist Visa – 60 Days"],
    processing: "1-3 Business Days",
    fee: "From ₹2,500",
    docs: ["Valid Passport", "Return Ticket", "Hotel Confirmation", "Travel Insurance"],
  },
  {
    country: "France (Schengen)",
    flag: "🇫🇷",
    types: ["Schengen Tourist Visa", "Short Stay Visa", "Multiple Entry Schengen"],
    processing: "10-15 Business Days",
    fee: "From ₹8,500",
    docs: ["Valid Passport", "Bank Statement (3 months)", "ITR/Employment Proof", "Travel Insurance", "Itinerary"],
  },
  {
    country: "Maldives",
    flag: "🇲🇻",
    types: ["Visa on Arrival (Free)", "Tourist Visa – 30 Days"],
    processing: "Same Day",
    fee: "Free / From ₹1,000",
    docs: ["Valid Passport", "Return Ticket", "Hotel Confirmation", "Sufficient Funds Proof"],
  },
  {
    country: "Singapore",
    flag: "🇸🇬",
    types: ["Tourist Visa – 30 Days", "Multiple Entry Visa"],
    processing: "5-7 Business Days",
    fee: "From ₹4,200",
    docs: ["Valid Passport", "Photograph", "Bank Statement", "Employment Letter", "Itinerary"],
  },
];

const process = [
  { step: "01", title: "Submit Documents", desc: "Send us your passport and required documents via WhatsApp or email." },
  { step: "02", title: "Application Filing", desc: "Our visa experts verify and submit your application to the respective embassy/authority." },
  { step: "03", title: "Processing & Tracking", desc: "We track your application status and keep you updated throughout the process." },
  { step: "04", title: "Visa Received", desc: "Your approved visa is delivered to you digitally or physically, ready to travel!" },
];

export function VisaServices() {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-[#1a3c5e] py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Hassle-Free Visas</span>
          <h1 className="text-white text-5xl font-bold mt-2 mb-4">Visa Services</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            We handle your visa paperwork so you can focus on packing your bags. Fast, reliable, and transparent visa assistance for 50+ countries.
          </p>
          <div className="flex items-center justify-center gap-2 mt-5 text-sm text-white/60">
            <Link to="/" className="hover:text-[#f97316] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#f97316]">Visa Services</span>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Globe, value: "50+", label: "Countries Covered" },
              { icon: CheckCircle, value: "98%", label: "Approval Rate" },
              { icon: Clock, value: "24-48hrs", label: "Express Processing" },
              { icon: Shield, value: "100%", label: "Secure & Confidential" },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <s.icon size={22} className="text-[#f97316]" />
                </div>
                <div className="text-[#1a3c5e] text-2xl font-bold">{s.value}</div>
                <div className="text-gray-500 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visa Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Popular Destinations</span>
            <h2 className="text-[#1a3c5e] text-4xl font-bold mt-2">Visa Information by Country</h2>
            <p className="text-gray-500 mt-3">Everything you need to know about visa requirements for your destination</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visaTypes.map((v, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
                <div className="bg-[#1a3c5e] px-6 py-5 flex items-center gap-3">
                  <span className="text-3xl">{v.flag}</span>
                  <div>
                    <h3 className="text-white font-bold text-lg">{v.country}</h3>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="flex items-center gap-1 text-white/60 text-xs"><Clock size={11} />{v.processing}</span>
                      <span className="text-[#f97316] text-xs font-semibold">{v.fee}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Visa Types</p>
                    <div className="space-y-1">
                      {v.types.map((t) => (
                        <div key={t} className="flex items-center gap-2 text-sm text-gray-700">
                          <div className="w-1.5 h-1.5 bg-[#f97316] rounded-full flex-shrink-0" />
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Documents Required</p>
                    <div className="space-y-1">
                      {v.docs.map((d) => (
                        <div key={d} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle size={13} className="text-green-500 flex-shrink-0" />
                          {d}
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="mt-5 block text-center bg-[#f97316] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#ea6c0a] transition-colors"
                  >
                    Apply for Visa
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Simple & Easy</span>
            <h2 className="text-[#1a3c5e] text-4xl font-bold mt-2">How It Works</h2>
            <p className="text-gray-500 mt-3">Our streamlined visa process takes the stress out of your travel preparations</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <div key={i} className="text-center relative">
                <div className="w-16 h-16 bg-[#f97316] rounded-2xl flex items-center justify-center mx-auto mb-5 text-white font-bold text-xl shadow-lg">
                  {p.step}
                </div>
                <h3 className="text-[#1a3c5e] font-bold mb-2">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-0.5 bg-orange-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Note */}
      <section className="py-10 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-4 bg-white rounded-2xl p-6 border border-amber-200 shadow-sm">
            <AlertCircle size={24} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-gray-800 font-bold mb-2">Important Disclaimer</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Visa approval is at the sole discretion of the respective country's immigration authority. We facilitate the application process and cannot guarantee visa approval. Processing times and fees are indicative and subject to change. Please contact us for the latest updates before applying.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#1a3c5e]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FileText size={36} className="text-[#f97316] mx-auto mb-4" />
          <h2 className="text-white text-3xl font-bold mb-3">Need Visa Assistance?</h2>
          <p className="text-white/70 mb-7">Our visa experts are ready to guide you. Call us or drop a message and we'll get back to you within 2 hours.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-[#f97316] text-white px-8 py-4 rounded-full font-bold hover:bg-[#ea6c0a] transition-colors">
              Apply for Visa
            </Link>
            <a href="tel:+919876543210" className="border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-[#1a3c5e] transition-colors flex items-center justify-center gap-2">
              <Phone size={18} /> +91 98765 43210
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
