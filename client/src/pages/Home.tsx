import { useEffect, useState } from "react";
import {
  Briefcase,
  ChevronRight,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_INFO, PROPERTIES, type PropertyData } from "@/data/properties";
import { Navbar } from "@/components/Navbar";
import { HeroSearch, type HeroFilterState } from "@/components/HeroSearch";
import { HighlightRibbon } from "@/components/HighlightRibbon";
import { PropertyCard } from "@/components/PropertyCard";
import { ComparisonSection } from "@/components/ComparisonSection";
import { InquiryForm } from "@/components/InquiryForm";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";

export default function Home() {
  const { lang, t } = useLanguage();

  useEffect(() => {
    document.title =
      lang === "en"
        ? "BW Rentals NJ | Furnished Homes in East Windsor & Robbinsville"
        : "BW Rentals NJ | Hogares Amueblados en East Windsor y Robbinsville";
  }, [lang]);

  const [filters, setFilters] = useState<HeroFilterState>({
    location: "all",
    stay: "1+",
    petsOnly: false,
  });
  const [inquiryProperty, setInquiryProperty] = useState<
    "robbinsville" | "east-windsor" | "both"
  >("both");

  const filteredProperties = PROPERTIES.filter((p) => {
    if (filters.location !== "all" && p.id !== filters.location) return false;
    if (filters.petsOnly && !p.petFriendly) return false;
    return true;
  });

  const scrollToListings = () => {
    document.getElementById("residences")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleQuickInquire = (propertyId: PropertyData["id"]) => {
    setInquiryProperty(propertyId);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const hasActiveFilter = filters.location !== "all" || filters.petsOnly;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />

      <main className="flex-1">
        <HeroSearch
          filters={filters}
          onChange={setFilters}
          onExplore={scrollToListings}
        />

        <HighlightRibbon />

        {/* Featured Residences Section (CozyCozy clean breadcrumb + vibrant card grid) */}
        <section id="residences" className="py-12 sm:py-16 bg-white">
          <div className="container">
            {/* CozyCozy-style subtle breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-4">
              <span className="text-slate-600">{t("props.breadcrumbHome")}</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#C21875] font-semibold">
                {t("props.breadcrumbRegion")}
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
              <div>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mb-2">
                  {t("props.heading")}
                </h2>
                <p className="text-slate-600 text-base max-w-2xl">
                  {t("props.subheading")}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs sm:text-sm font-bold text-slate-500 bg-slate-100 px-3.5 py-1.5 rounded-full">
                  {t("props.showing")} {filteredProperties.length} {t("props.of")}{" "}
                  {PROPERTIES.length} {t("props.homes")}
                </span>
                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={() =>
                      setFilters({ location: "all", stay: "1+", petsOnly: false })
                    }
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#C21875] bg-[#FDF2F8] hover:bg-[#FCE7F3] px-3.5 py-1.5 rounded-full transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    {t("props.resetFilters")}
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onQuickInquire={handleQuickInquire}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Vibrant Hospitality Value Props */}
        <section className="py-14 sm:py-18 bg-gradient-to-b from-white via-[#FDF2F8]/45 to-white">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#C21875] bg-[#FDF2F8] px-3 py-1 rounded-full mb-3">
                {t("why.eyebrow")}
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
                {t("why.title")}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl border border-slate-200/80 p-7 cozy-card-shadow">
                <div className="w-12 h-12 rounded-2xl bg-[#FDF2F8] text-[#C21875] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-display font-extrabold text-xl text-slate-900 mb-2">
                  {t("why.card1Title")}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t("why.card1Desc")}
                </p>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200/80 p-7 cozy-card-shadow">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h3 className="font-display font-extrabold text-xl text-slate-900 mb-2">
                  {t("why.card2Title")}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t("why.card2Desc")}
                </p>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200/80 p-7 cozy-card-shadow">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-display font-extrabold text-xl text-slate-900 mb-2">
                  {t("why.card3Title")}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t("why.card3Desc")}
                </p>
              </div>
            </div>
          </div>
        </section>

        <ComparisonSection />

        {/* Direct Contact + Inquiry Form Section */}
        <section id="contact" className="py-16 sm:py-20 bg-white">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 items-start">
              <div className="lg:sticky lg:top-24">
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#C21875] bg-[#FDF2F8] px-3 py-1 rounded-full mb-3">
                  {t("contact.eyebrow")}
                </span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mb-4">
                  {t("contact.title")}
                </h2>
                <p className="text-slate-600 text-base leading-relaxed mb-7">
                  {t("contact.desc")}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  <a
                    href={`tel:${CONTACT_INFO.phoneTel}`}
                    className="inline-flex items-center gap-2 bg-[#C21875] hover:bg-[#A01160] text-white px-6 py-3.5 rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{t("contact.callBtn")}</span>
                  </a>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white px-6 py-3.5 rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{t("contact.whatsappBtn")}</span>
                  </a>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="inline-flex items-center gap-2 border border-slate-200 hover:border-[#C21875] bg-white text-slate-800 hover:text-[#C21875] px-6 py-3.5 rounded-full text-sm font-bold transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{t("contact.emailBtn")}</span>
                  </a>
                </div>

                {/* Quick Pricing Reminder Card */}
                <div className="rounded-3xl bg-slate-50 border border-slate-200/80 p-5 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-slate-800">East Windsor (3 Bed / 2 Bath)</span>
                    <span className="font-display font-extrabold text-lg text-[#C21875]">
                      $5,500/mo
                    </span>
                  </div>
                  <div className="h-px bg-slate-200/80" />
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-slate-800">Robbinsville (2 Bed / 1 Bath)</span>
                    <span className="font-display font-extrabold text-lg text-[#C21875]">
                      $3,300/mo
                    </span>
                  </div>
                </div>
              </div>

              <InquiryForm
                key={inquiryProperty}
                defaultProperty={inquiryProperty}
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}
