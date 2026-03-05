import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface NavbarProps {
  onAbout: () => void;
  onServices: () => void;
  onProducts: () => void;
  onContact: () => void;
}

export default function Navbar({
  onAbout,
  onServices,
  onProducts,
  onContact,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", action: onAbout, ocid: "nav.about_link" },
    { label: "Services", action: onServices, ocid: "nav.services_link" },
    { label: "Products", action: onProducts, ocid: "nav.products_link" },
    { label: "Contact", action: onContact, ocid: "nav.contact_link" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-900/95 backdrop-blur-md shadow-navy"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="/assets/generated/svaan-logo-transparent.dim_400x120.png"
            alt="Svaan Sports"
            className="h-9 w-auto brightness-0 invert"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              data-ocid={link.ocid}
              onClick={link.action}
              className="px-4 py-2 text-sm font-medium text-white/80 hover:text-gold-500 transition-colors duration-200 tracking-wide"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Admin Login Button */}
        <div className="hidden md:block">
          <Link to="/admin">
            <Button
              data-ocid="nav.admin_link"
              size="sm"
              className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold tracking-wide shadow-gold"
            >
              Admin Login
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-navy-900/98 backdrop-blur-md border-t border-white/10"
          >
            <div className="container mx-auto px-6 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  data-ocid={link.ocid}
                  onClick={() => {
                    link.action();
                    setMobileOpen(false);
                  }}
                  className="text-left px-4 py-3 text-white/80 hover:text-gold-500 transition-colors font-medium"
                >
                  {link.label}
                </button>
              ))}
              <Link to="/admin" onClick={() => setMobileOpen(false)}>
                <Button
                  data-ocid="nav.admin_link"
                  className="w-full mt-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold"
                >
                  Admin Login
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
