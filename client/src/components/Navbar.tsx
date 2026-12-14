import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Globe, Home, Menu, Phone, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_INFO } from "@/data/properties";

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: t("nav.properties") },
    { href: "/east-windsor", label: `${t("nav.eastWindsor")} ($5,500)` },
    { href: "/robbinsville", label: `${t("nav.robbinsville")} ($3,300)` },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="container h-18 flex items-center justify-between gap-4">
        {/* CozyCozy-inspired vibrant magenta rounded brand pill */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 bg-[#C21875] hover:bg-[#A01160] text-white px-4 py-2 rounded-full transition-all shadow-sm hover:shadow-md group"
        >
          <span className="w-7 h-7 rounded-full bg-white/18 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Home className="w-4 h-4 text-white" strokeWidth={2.5} />
          </span>
          <span className="font-display font-extrabold text-base sm:text-lg tracking-tight leading-none">
            {t("brand.name")}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full leading-none">
            {t("brand.region")}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const active = location === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#FDF2F8] text-[#C21875]"
                    : "text-slate-700 hover:text-[#C21875] hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {location === "/" && (
            <>
              <a
                href="#compare"
                className="px-4 py-2 rounded-full text-sm font-semibold text-slate-700 hover:text-[#C21875] hover:bg-slate-50 transition-colors"
              >
                {t("nav.compare")}
              </a>
              <a
                href="#contact"
                className="px-4 py-2 rounded-full text-sm font-semibold text-slate-700 hover:text-[#C21875] hover:bg-slate-50 transition-colors"
              >
                {t("nav.contact")}
              </a>
            </>
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLang}
            title={lang === "en" ? "Cambiar a Español" : "Switch to English"}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-slate-200 bg-white hover:border-[#C21875]/40 hover:bg-[#FDF2F8] text-slate-700 hover:text-[#C21875] text-xs font-bold transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === "en" ? "ES" : "EN"}</span>
          </button>

          <a
            href={`tel:${CONTACT_INFO.phoneTel}`}
            className="hidden sm:inline-flex items-center gap-2 bg-[#C21875] hover:bg-[#A01160] text-white px-4 py-2 rounded-full text-sm font-bold shadow-sm hover:shadow-md transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-2 shadow-lg">
          {navLinks.map((item) => {
            const active = location === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  active ? "bg-[#FDF2F8] text-[#C21875]" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={`tel:${CONTACT_INFO.phoneTel}`}
            className="flex items-center justify-center gap-2 w-full bg-[#C21875] text-white py-3 rounded-xl text-sm font-bold mt-2"
          >
            <Phone className="w-4 h-4" />
            <span>{t("contact.callBtn")}</span>
          </a>
        </div>
      )}
    </header>
  );
}
