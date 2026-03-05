import { Link } from "@tanstack/react-router";
import { Globe, Mail, Phone } from "lucide-react";

interface FooterProps {
  onContact: () => void;
}

export default function Footer({ onContact }: FooterProps) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="svaan-gradient border-t border-white/10">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <img
              src="/assets/generated/svaan-logo-transparent.dim_400x120.png"
              alt="Svaan Sports"
              className="h-9 w-auto brightness-0 invert mb-4"
            />
            <p className="text-white/55 text-sm leading-relaxed max-w-xs">
              Your trusted global partner for premium sports equipment import
              and export. Connecting manufacturers to markets worldwide since
              2012.
            </p>
            <div className="flex items-center gap-2 mt-6">
              <Globe size={14} className="text-gold-500" />
              <span className="text-white/40 text-xs">
                Serving 40+ countries worldwide
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white text-sm font-heading font-bold uppercase tracking-widest mb-5">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Products", href: "#products" },
                { label: "Contact", action: onContact },
              ].map((item) => (
                <li key={item.label}>
                  {item.action ? (
                    <button
                      type="button"
                      onClick={item.action}
                      className="text-white/50 hover:text-gold-500 text-sm transition-colors"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className="text-white/50 hover:text-gold-500 text-sm transition-colors"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-heading font-bold uppercase tracking-widest mb-5">
              Contact
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2.5 text-white/50 text-sm">
                <Mail size={13} className="text-gold-500 flex-shrink-0" />
                trade@svaansports.com
              </li>
              <li className="flex items-center gap-2.5 text-white/50 text-sm">
                <Phone size={13} className="text-gold-500 flex-shrink-0" />
                +1 (800) 792-2600
              </li>
            </ul>

            <div className="mt-6">
              <Link to="/admin">
                <span className="text-white/30 hover:text-white/50 text-xs transition-colors">
                  Admin Portal →
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {year} Svaan Sports. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-gold-500 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
