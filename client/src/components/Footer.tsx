import { Link } from "wouter";
import { Home, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_INFO } from "@/data/properties";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-14 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-800">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 bg-[#C21875] text-white px-4 py-2 rounded-full mb-4"
            >
              <Home className="w-4 h-4" strokeWidth={2.5} />
              <span className="font-display font-extrabold text-base tracking-tight">
                {t("brand.name")}
              </span>
              <span className="text-[11px] font-bold bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full leading-none">
                {t("brand.region")}
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t("footer.desc")}
            </p>
          </div>

          {/* Residences */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              {t("footer.properties")}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/east-windsor"
                  className="hover:text-white transition-colors flex items-center justify-between max-w-xs"
                >
                  <span>East Windsor, NJ (3 Bed / 2 Bath)</span>
                  <span className="font-bold text-amber-300">$5,500/mo</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/robbinsville"
                  className="hover:text-white transition-colors flex items-center justify-between max-w-xs"
                >
                  <span>Robbinsville, NJ (2 Bed / 1 Bath)</span>
                  <span className="font-bold text-amber-300">$3,300/mo</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              {t("footer.contact")}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="font-semibold text-white">{CONTACT_INFO.ownerName}</li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phoneTel}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E13C95]" />
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#E13C95]" />
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  WhatsApp Direct
                </a>
              </li>
              <li className="text-xs text-slate-400 pt-1">{t("footer.daily")}</li>
            </ul>
          </div>
        </div>

        {/* Equal Housing Opportunity & Compliance Disclosures */}
        <div className="py-6 border-b border-slate-800 space-y-3">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-white flex flex-col items-center justify-center shrink-0 mt-0.5"
              title={t("footer.equalHousingTitle")}
            >
              <Home className="w-4 h-4 text-amber-300" />
              <span className="text-[9px] font-black leading-none -mt-0.5 text-white">=</span>
            </span>
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-white">
                {t("footer.equalHousingTitle")}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t("footer.equalHousingText")}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t("footer.disclaimer")}
          </p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>{t("footer.rights")}</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#E13C95]" />
            {t("footer.location")}
          </span>
        </div>
      </div>
    </footer>
  );
}
