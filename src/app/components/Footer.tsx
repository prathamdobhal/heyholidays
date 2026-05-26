import { Link } from "react-router";
import { Phone, Mail, MapPin, Plane, Facebook, Instagram, Twitter, Youtube, Send } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#0f2436] text-white">
      {/* Newsletter strip */}
      <div className="bg-[#f97316]">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white text-xl font-bold">Subscribe to Our Newsletter</h3>
            <p className="text-orange-100 text-sm mt-1">Get exclusive deals and travel inspiration delivered to your inbox.</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
            {subscribed ? (
              <div className="bg-white/20 text-white px-6 py-3 rounded-full text-sm font-medium">
                ✓ Thanks for subscribing!
              </div>
            ) : (
              <>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 md:w-72 bg-white text-gray-800 px-4 py-3 rounded-full text-sm outline-none placeholder:text-gray-400"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#1a3c5e] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#15324f] transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <Send size={14} />
                  Subscribe
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 bg-[#f97316] rounded-full flex items-center justify-center">
                <Plane size={18} className="text-white rotate-45" />
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-tight">YOUR</div>
                <div className="text-[#f97316] font-bold text-lg leading-tight -mt-1">HOLIDAYS</div>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your trusted travel partner for creating unforgettable memories. We specialize in tailor-made holidays, honeymoon packages, and group tours across the globe.
            </p>
            <div className="flex gap-3">
              {[{ icon: Facebook, label: "Facebook" }, { icon: Instagram, label: "Instagram" }, { icon: Twitter, label: "Twitter" }, { icon: Youtube, label: "YouTube" }].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f97316] transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5 text-base">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Destinations", path: "/destinations" },
                { label: "Tour Packages", path: "/packages" },
                { label: "Honeymoon", path: "/honeymoon" },
                { label: "Visa Services", path: "/visa-services" },
                { label: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#f97316] text-sm transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-[#f97316] rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h4 className="text-white font-bold mb-5 text-base">Popular Destinations</h4>
            <ul className="space-y-3">
              {["Maldives", "Dubai", "Paris", "Bali", "Singapore", "Thailand", "Switzerland", "Mauritius"].map((dest) => (
                <li key={dest}>
                  <Link
                    to="/destinations"
                    className="text-gray-400 hover:text-[#f97316] text-sm transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-[#f97316] rounded-full" />
                    {dest}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-5 text-base">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-gray-400">
                <MapPin size={16} className="text-[#f97316] mt-0.5 flex-shrink-0" />
                <span>123, Travel House, MG Road, Mumbai - 400001, Maharashtra, India</span>
              </li>
              <li>
                <a href="tel:+919876543210" className="flex gap-3 text-sm text-gray-400 hover:text-[#f97316] transition-colors">
                  <Phone size={16} className="text-[#f97316] flex-shrink-0" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a href="tel:+911234567890" className="flex gap-3 text-sm text-gray-400 hover:text-[#f97316] transition-colors">
                  <Phone size={16} className="text-[#f97316] flex-shrink-0" />
                  +91 12345 67890
                </a>
              </li>
              <li>
                <a href="mailto:info@yourholidays.com" className="flex gap-3 text-sm text-gray-400 hover:text-[#f97316] transition-colors">
                  <Mail size={16} className="text-[#f97316] flex-shrink-0" />
                  info@yourholidays.com
                </a>
              </li>
            </ul>

            <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-xs text-gray-400 mb-1">Working Hours</p>
              <p className="text-sm text-white font-medium">Mon – Sat: 9:00 AM – 7:00 PM</p>
              <p className="text-sm text-white font-medium">Sunday: 10:00 AM – 4:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-400">
          <p>© 2026 Your Holidays. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-[#f97316] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#f97316] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#f97316] transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
