import { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import CookieConsent from "./CookieConsent";
import WebnoxLogo from "./ui/Logo";
import { Menu, X, ArrowRight, Instagram, Linkedin } from "lucide-react";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
    { label: "Terms", href: "/terms" }
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-black text-foreground selection:bg-white selection:text-black">
      <ScrollToTop />

      {/* Main Header / Navigation */}
      <header data-webild-section="Header" className="fixed top-0 inset-x-0 z-50 bg-transparent border-b border-white/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group text-white tracking-tight transition-opacity duration-200 hover:opacity-90"
            aria-label="Webnox Studios Home Page"
          >
            <WebnoxLogo className="h-9 md:h-11 w-auto" variant="dark" showText={true} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-sans tracking-wide transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-white font-medium border-b border-white/40 pb-0.5"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA & Social Links */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-3 mr-2 border-r border-white/15 pr-4">
              <a
                href="https://www.instagram.com/webnoxstudios?knvt=MWtzbm9tMXhpMTRveA%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors duration-200 p-1.5 hover:bg-white/10 rounded-full"
                aria-label="Webnox Studios Instagram"
                title="Instagram (@webnoxstudios)"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://www.linkedin.com/company/webnoxstudios"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors duration-200 p-1.5 hover:bg-white/10 rounded-full"
                aria-label="Webnox Studios LinkedIn"
                title="LinkedIn (Webnox Studios)"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
            </div>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-xs font-mono uppercase tracking-wider text-white transition-all duration-300 hover:bg-white hover:text-black hover:scale-105"
            >
              <span>View Plans</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white/70 hover:text-white rounded-lg focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-white/10 bg-black/95 backdrop-blur-xl px-6 py-6 space-y-4">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-base font-sans py-2 border-b border-white/5 ${
                    isActive(link.href) ? "text-white font-medium" : "text-white/60"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="pt-2 flex flex-col gap-4">
              <Link
                to="/pricing"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
              >
                <span>View Pricing Plans</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center justify-center gap-6 pt-3 border-t border-white/10">
                <a
                  href="https://www.instagram.com/webnoxstudios?knvt=MWtzbm9tMXhpMTRveA%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors py-1"
                >
                  <Instagram className="h-4.5 w-4.5 text-pink-400" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://www.linkedin.com/company/webnoxstudios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors py-1"
                >
                  <Linkedin className="h-4.5 w-4.5 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Comprehensive Site Footer */}
      <footer className="border-t border-white/10 bg-black text-white py-16 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 md:gap-10">
            {/* Brand column */}
            <div className="space-y-4 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 text-white" aria-label="Webnox Studios Home Page">
                <WebnoxLogo className="h-9 w-auto" variant="dark" showText={true} />
              </Link>
              <p className="text-xs text-white/60 leading-relaxed font-sans max-w-sm">
                Webnox Studios is a premium web design and digital engineering agency. We craft high-performance 3D web experiences optimized for conversion, SEO, AEO, and GEO.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.instagram.com/webnoxstudios?knvt=MWtzbm9tMXhpMTRveA%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all"
                  aria-label="Webnox Studios Instagram"
                  title="Instagram (@webnoxstudios)"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/company/webnoxstudios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all"
                  aria-label="Webnox Studios LinkedIn"
                  title="LinkedIn (Webnox Studios)"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Pages Navigation */}
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                Navigation
              </p>
              <ul className="space-y-2 text-sm text-white/70">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            {/* Pricing Packages */}
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                Pricing Plans
              </p>
              <ul className="space-y-2 text-sm text-white/70">
                <li><Link to="/pricing" className="hover:text-white transition-colors">Base Plan ($799)</Link></li>
                <li><Link to="/pricing" className="hover:text-white transition-colors">Small Business ($2,499)</Link></li>
                <li><Link to="/pricing" className="hover:text-white transition-colors">Enterprise Plan ($4,999)</Link></li>
              </ul>
            </div>

            {/* Social & Legal Links */}
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                Social Networks
              </p>
              <ul className="space-y-2 text-sm text-white/70">
                <li>
                  <a
                    href="https://www.instagram.com/webnoxstudios?knvt=MWtzbm9tMXhpMTRveA%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Instagram className="h-3.5 w-3.5 text-pink-400" />
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/webnoxstudios"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-blue-400" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li className="pt-2"><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
            <p>© 2026 Webnox Studios. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/terms" className="hover:text-white transition-colors">Terms and Conditions</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </footer>

      <CookieConsent />
    </div>
  );
}
