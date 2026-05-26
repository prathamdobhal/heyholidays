import { useState } from "react";
import { Link } from "react-router";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageSquare, Globe } from "lucide-react";

export function Contact() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", destination: "", travelers: "2",
    travelDate: "", budget: "", message: "", type: "Leisure",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const contactInfo = [
    { icon: Phone, label: "Call Us", value: "+91 98765 43210", sub: "+91 12345 67890", href: "tel:+919876543210" },
    { icon: Mail, label: "Email Us", value: "info@yourholidays.com", sub: "bookings@yourholidays.com", href: "mailto:info@yourholidays.com" },
    { icon: MapPin, label: "Visit Us", value: "123, Travel House, MG Road", sub: "Mumbai – 400001, Maharashtra", href: "#" },
    { icon: Clock, label: "Working Hours", value: "Mon – Sat: 9 AM – 7 PM", sub: "Sunday: 10 AM – 4 PM", href: "#" },
  ];

  const tripTypes = ["Leisure", "Honeymoon", "Family", "Adventure", "Corporate", "Group Tour", "Solo"];
  const budgets = ["Below ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹2,00,000", "Above ₹2,00,000", "Flexible"];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-[#1a3c5e] py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">We'd Love to Help</span>
          <h1 className="text-white text-5xl font-bold mt-2 mb-4">Contact Us</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Ready to plan your next adventure? Get in touch with our travel experts — we'll create the perfect trip for you.
          </p>
          <div className="flex items-center justify-center gap-2 mt-5 text-sm text-white/60">
            <Link to="/" className="hover:text-[#f97316] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#f97316]">Contact Us</span>
          </div>
        </div>
      </div>

      {/* Contact Cards */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((item, i) => (
              <a key={i} href={item.href} className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group">
                <div className="w-13 h-13 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#f97316] transition-colors w-12 h-12">
                  <item.icon size={22} className="text-[#f97316] group-hover:text-white transition-colors" />
                </div>
                <p className="text-gray-400 text-xs font-semibold uppercase mb-2">{item.label}</p>
                <p className="text-[#1a3c5e] font-bold text-sm">{item.value}</p>
                <p className="text-gray-500 text-xs mt-1">{item.sub}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <span className="text-[#f97316] text-sm font-semibold uppercase tracking-widest">Plan Your Trip</span>
              <h2 className="text-[#1a3c5e] text-3xl font-bold mt-2 mb-7">Send Us an Enquiry</h2>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <h3 className="text-[#1a3c5e] text-2xl font-bold mb-3">Enquiry Submitted!</h3>
                  <p className="text-gray-600 mb-6">
                    Thank you, <strong>{form.name || "Traveler"}</strong>! Our travel expert will contact you within <strong>2 business hours</strong>.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", destination: "", travelers: "2", travelDate: "", budget: "", message: "", type: "Leisure" }); }}
                    className="bg-[#f97316] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#ea6c0a] transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</label>
                      <input name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Destination</label>
                      <input name="destination" value={form.destination} onChange={handleChange} placeholder="e.g. Maldives, Dubai"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Travel Date</label>
                      <input name="travelDate" type="date" value={form.travelDate} onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">No. of Travelers</label>
                      <select name="travelers" value={form.travelers} onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-colors">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? "Person" : "People"}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2.5">Trip Type</label>
                    <div className="flex flex-wrap gap-2">
                      {tripTypes.map((t) => (
                        <button key={t} type="button" onClick={() => setForm({ ...form, type: t })}
                          className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${form.type === t ? "bg-[#f97316] text-white border-[#f97316]" : "bg-white text-gray-600 border-gray-200 hover:border-[#f97316] hover:text-[#f97316]"}`}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Budget (per person)</label>
                    <select name="budget" value={form.budget} onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-colors">
                      <option value="">Select your budget range</option>
                      {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Additional Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                      placeholder="Tell us about your dream trip, special requirements, or any questions you have..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#f97316] transition-colors resize-none" />
                  </div>

                  <button type="submit" disabled={loading}
                    className="w-full bg-[#f97316] text-white py-4 rounded-xl font-bold text-base hover:bg-[#ea6c0a] transition-colors shadow-md flex items-center justify-center gap-2 disabled:opacity-70">
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <><Send size={18} /> Send Enquiry</>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-7">
              {/* Quick Contact */}
              <div className="bg-[#1a3c5e] rounded-2xl p-7 text-white">
                <MessageSquare size={24} className="text-[#f97316] mb-4" />
                <h3 className="font-bold text-xl mb-2">Prefer to Call?</h3>
                <p className="text-white/70 text-sm mb-5">Our travel consultants are available Mon–Sat, 9 AM to 7 PM.</p>
                <a href="tel:+919876543210" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors rounded-xl px-5 py-4 mb-3">
                  <Phone size={18} className="text-[#f97316]" />
                  <div>
                    <div className="text-white font-bold">+91 98765 43210</div>
                    <div className="text-white/50 text-xs">Primary Number</div>
                  </div>
                </a>
                <a href="tel:+911234567890" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors rounded-xl px-5 py-4">
                  <Phone size={18} className="text-[#f97316]" />
                  <div>
                    <div className="text-white font-bold">+91 12345 67890</div>
                    <div className="text-white/50 text-xs">Alternate Number</div>
                  </div>
                </a>
              </div>

              {/* WhatsApp */}
              <div className="bg-green-50 border border-green-200 rounded-2xl p-7">
                <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center mb-4">
                  <MessageSquare size={20} className="text-white" />
                </div>
                <h3 className="text-[#1a3c5e] font-bold text-lg mb-2">WhatsApp Us</h3>
                <p className="text-gray-600 text-sm mb-4">Get instant responses on WhatsApp. Send us your requirements and we'll plan your trip!</p>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
                  className="block text-center bg-green-500 text-white py-3 rounded-xl font-semibold text-sm hover:bg-green-600 transition-colors">
                  Chat on WhatsApp
                </a>
              </div>

              {/* Office Info */}
              <div className="bg-gray-50 rounded-2xl p-7 border border-gray-200">
                <Globe size={22} className="text-[#f97316] mb-4" />
                <h3 className="text-[#1a3c5e] font-bold text-lg mb-4">Visit Our Office</h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex gap-2"><MapPin size={16} className="text-[#f97316] flex-shrink-0 mt-0.5" /><span>123, Travel House, MG Road, Mumbai – 400001, Maharashtra, India</span></div>
                  <div className="flex gap-2"><Clock size={16} className="text-[#f97316] flex-shrink-0" /><div><div>Mon – Sat: 9:00 AM – 7:00 PM</div><div>Sunday: 10:00 AM – 4:00 PM</div></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="h-80 bg-gray-200 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center flex-col gap-3">
          <MapPin size={40} className="text-[#f97316]" />
          <p className="text-gray-500 text-sm">123, Travel House, MG Road, Mumbai</p>
          <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
            className="bg-[#f97316] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#ea6c0a] transition-colors shadow">
            View on Google Maps
          </a>
        </div>
        {/* subtle grid pattern */}
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(#ccc 1px, transparent 1px), linear-gradient(90deg, #ccc 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </section>
    </div>
  );
}
