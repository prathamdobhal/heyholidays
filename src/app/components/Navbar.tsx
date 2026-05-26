import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Phone, Mail, MapPin, ChevronDown, Plane } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Destinations", path: "/destinations" },
  { label: "Tour Packages", path: "/packages" },
  { label: "Honeymoon", path: "/honeymoon" },
  { label: "Visa Services", path: "/visa-services" },
  { label: "Contact", path: "/contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#1a3c5e] text-white py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6 text-sm">
            <span className="flex items-center gap-1.5">
              <Phone size={13} />
              +91 98765 43210
            </span>
            <span className="flex items-center gap-1.5">
              <Mail size={13} />
              info@yourholidays.com
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={13} />
              Mumbai, India
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="#" className="hover:text-[#f97316] transition-colors">Facebook</a>
            <a href="#" className="hover:text-[#f97316] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#f97316] transition-colors">Twitter</a>
            <a href="#" className="hover:text-[#f97316] transition-colors">YouTube</a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled || !isHome
            ? "bg-white shadow-md"
            : "bg-white/95 backdrop-blur-md shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-[#f97316] rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <Plane size={20} className="text-white rotate-45" />
              </div>
              <div>
                <div className="text-[#1a3c5e] font-bold text-lg leading-tight">YOUR</div>
                <div className="text-[#f97316] font-bold text-lg leading-tight -mt-1">HOLIDAYS</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors relative ${
                    isActive(link.path)
                      ? "text-[#f97316]"
                      : "text-[#1a3c5e] hover:text-[#f97316]"
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#f97316] rounded-full" />
                  )}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/contact"
                className="bg-[#f97316] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#ea6c0a] transition-colors shadow-md hover:shadow-lg"
              >
                Book Now
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-[#1a3c5e] hover:text-[#f97316] transition-colors"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? "bg-orange-50 text-[#f97316]"
                      : "text-[#1a3c5e] hover:bg-orange-50 hover:text-[#f97316]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 pb-1">
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center bg-[#f97316] text-white px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#ea6c0a] transition-colors"
                >
                  Book Now
                </Link>
              </div>
              <div className="pt-2 border-t border-gray-100 flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1"><Phone size={11} /> +91 98765 43210</span>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
