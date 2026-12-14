import { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Calendar,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
  MapPin,
  MessageSquare,
  PawPrint,
  Phone,
  X,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_INFO, PROPERTIES, getPropertyById } from "@/data/properties";
import { Navbar } from "@/components/Navbar";
import { InquiryForm } from "@/components/InquiryForm";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { EmailActionButton } from "@/components/EmailActionButton";
import NotFound from "@/pages/NotFound";

interface PropertyDetailProps {
  propertyId: "robbinsville" | "east-windsor";
}

export default function PropertyDetail({ propertyId }: PropertyDetailProps) {
  const { lang, t } = useLanguage();
  const property = getPropertyById(propertyId);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [propertyId]);

  useEffect(() => {
    if (!property) return;
    const c = property.copy[lang];
    document.title = `${c.town}, NJ (${property.priceFormatted}/mo) | BW Rentals NJ`;
  }, [property, lang]);

  useEffect(() => {
    if (lightboxIdx === null || !property) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % property.photos.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + property.photos.length) % property.photos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, property]);

  if (!property) return <NotFound />;

  const c = property.copy[lang];
  const otherProperty = PROPERTIES.find((p) => p.id !== property.id)!;
  const oc = otherProperty.copy[lang];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />

      <main className="flex-1 pb-20">
        {/* Top Breadcrumb & Title Header */}
        <section className="pt-7 pb-6 bg-slate-50/70 border-b border-slate-200/70">
          <div className="container">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C21875] hover:text-[#A01160] mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t("detail.backHome")}</span>
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 bg-[#15803D] text-white text-xs font-bold px-3 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    {c.availabilityBadge}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-[#FDF2F8] text-[#C21875] text-xs font-bold px-3 py-1 rounded-full">
                    {c.badgePrimary}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">
                    {c.badgeSecondary}
                  </span>
                </div>

                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 leading-tight mb-2">
                  {c.title}
                </h1>
                <p className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-slate-500">
                  <MapPin className="w-4 h-4 text-[#C21875]" />
                  <span>{c.typeLabel}</span>
                </p>
              </div>

              <div className="flex items-baseline gap-1.5 bg-white border border-slate-200 rounded-2xl px-5 py-3 shadow-xs shrink-0 self-start lg:self-auto">
                <span className="font-display font-extrabold text-3xl text-[#C21875]">
                  {property.priceFormatted}
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  {t("props.perMonth")}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Photo Grid */}
        <section className="container pt-7">
          <div className="relative grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-3 rounded-3xl overflow-hidden md:h-[460px]">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="md:col-span-2 md:row-span-2 relative group overflow-hidden bg-slate-100 h-64 md:h-full"
            >
              <img
                src={property.photos[0]}
                alt={`${c.shortTitle} main view`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </button>
            {property.photos.slice(1, 5).map((photo, idx) => (
              <button
                key={photo}
                type="button"
                onClick={() => setLightboxIdx(idx + 1)}
                className="hidden md:block relative group overflow-hidden bg-slate-100 h-full"
              >
                <img
                  src={photo}
                  alt={`${c.shortTitle} view ${idx + 2}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </button>
            ))}

            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-white/95 hover:bg-white text-slate-900 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-full shadow-lg transition-all"
            >
              <Camera className="w-4 h-4 text-[#C21875]" />
              <span>
                {t("detail.allPhotos")} ({property.photos.length})
              </span>
            </button>
          </div>
        </section>

        {/* Content + Sticky Sidebar */}
        <section className="container pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-10 items-start">
            {/* Left Details Column */}
            <div className="space-y-10">
              {/* Quick Specs Bar */}
              <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#FDF2F8] text-[#C21875] flex items-center justify-center shrink-0">
                    <BedDouble className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="font-display font-extrabold text-lg text-slate-900">
                      {property.beds}
                    </div>
                    <div className="text-xs font-semibold text-slate-500">{t("props.beds")}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#FDF2F8] text-[#C21875] flex items-center justify-center shrink-0">
                    <Bath className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="font-display font-extrabold text-lg text-slate-900">
                      {property.baths}
                    </div>
                    <div className="text-xs font-semibold text-slate-500">
                      {property.baths === 1 ? t("props.bath") : t("props.baths")}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="font-display font-extrabold text-lg text-slate-900">
                      {property.minMonths}+
                    </div>
                    <div className="text-xs font-semibold text-slate-500">{t("props.minStayLabel")}</div>
                  </div>
                </div>
              </div>

              {/* About */}
              <div>
                <h2 className="font-display font-extrabold text-2xl text-slate-900 mb-4">
                  {t("detail.aboutTitle")}
                </h2>
                <div className="space-y-3.5 text-slate-600 text-base leading-relaxed">
                  {c.description.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h2 className="font-display font-extrabold text-2xl text-slate-900 mb-4">
                  {t("detail.amenitiesTitle")}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {c.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 bg-slate-50/80 border border-slate-100 rounded-2xl px-4 py-3"
                    >
                      <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-sm font-semibold text-slate-800">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lease Terms & Policies */}
              <div>
                <h2 className="font-display font-extrabold text-2xl text-slate-900 mb-4">
                  {t("detail.termsTitle")}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-slate-200 p-5 bg-white">
                    <div className="flex items-center gap-2 font-display font-bold text-slate-900 mb-1.5">
                      <Zap className="w-4 h-4 text-[#C21875]" />
                      <span>{t("compare.utilities")}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{c.utilitiesDetail}</p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 p-5 bg-white">
                    <div className="flex items-center gap-2 font-display font-bold text-slate-900 mb-1.5">
                      <PawPrint className="w-4 h-4 text-emerald-600" />
                      <span>{t("compare.pets")}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{c.petsDetail}</p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 p-5 bg-white">
                    <div className="flex items-center gap-2 font-display font-bold text-slate-900 mb-1.5">
                      <Calendar className="w-4 h-4 text-amber-600" />
                      <span>{t("compare.lease")}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{c.leaseDetail}</p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 p-5 bg-amber-50/50">
                    <div className="flex items-center gap-2 font-display font-bold text-slate-900 mb-1.5">
                      <Info className="w-4 h-4 text-amber-600" />
                      <span>{t("compare.ownerNote")}</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{c.ownerNote}</p>
                  </div>
                </div>
              </div>

              {/* Commute Highlights */}
              <div>
                <h2 className="font-display font-extrabold text-2xl text-slate-900 mb-4">
                  {lang === "en" ? "Location & Commute Access" : "Ubicación y Accesos"}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {c.commuteHighlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 bg-[#FDF2F8]/60 border border-[#C21875]/15 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-800"
                    >
                      <MapPin className="w-4 h-4 text-[#C21875] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Photo Gallery Grid */}
              <div>
                <h2 className="font-display font-extrabold text-2xl text-slate-900 mb-4">
                  {t("detail.galleryTitle")} ({property.photos.length})
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.photos.map((photo, idx) => (
                    <button
                      key={photo}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/60"
                    >
                      <img
                        src={photo}
                        alt={`${c.shortTitle} photo ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="lg:sticky lg:top-24 space-y-6">
              <div className="bg-gradient-to-br from-[#C21875] to-[#9E115E] text-white rounded-3xl p-6 shadow-lg">
                <div className="flex items-baseline justify-between gap-3 mb-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-white/80">
                      {t("props.from")}
                    </div>
                    <div className="font-display font-extrabold text-3xl">
                      {property.priceFormatted}
                      <span className="text-base font-semibold text-white/85">
                        {t("props.perMonth")}
                      </span>
                    </div>
                  </div>
                  <span className="bg-emerald-400 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full">
                    {c.availabilityBadge}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={`tel:${CONTACT_INFO.phoneTel}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-[#C21875] hover:bg-slate-50 py-3 px-4 rounded-full text-sm font-extrabold shadow-xs transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white py-3 px-4 rounded-full text-sm font-extrabold shadow-xs transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <div className="mt-2.5">
                  <EmailActionButton
                    variant="sidebar"
                    subject={`BW Rentals NJ — Inquiry for ${c.town} (${property.priceFormatted}/mo)`}
                  />
                </div>
              </div>

              <InquiryForm key={property.id} defaultProperty={property.id} />

              {/* Cross-link to the other residence */}
              <Link
                href={otherProperty.slug}
                className="group block bg-slate-50 hover:bg-[#FDF2F8]/60 border border-slate-200 hover:border-[#C21875]/35 rounded-3xl p-5 transition-all"
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#C21875] mb-2">
                  {t("detail.otherHome")}
                </div>
                <div className="flex items-center gap-4">
                  <img
                    src={otherProperty.coverImage}
                    alt={oc.shortTitle}
                    className="w-20 h-16 rounded-2xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="font-display font-extrabold text-base text-slate-900 group-hover:text-[#C21875] truncate">
                      {oc.town}, NJ — {otherProperty.priceFormatted}/mo
                    </div>
                    <div className="text-xs font-medium text-slate-500">
                      {otherProperty.beds} {t("props.beds")} • {otherProperty.baths}{" "}
                      {otherProperty.baths === 1 ? t("props.bath") : t("props.baths")}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#C21875] shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </aside>
          </div>
        </section>
      </main>

      {/* Interactive Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-sm flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div className="w-full max-w-5xl flex items-center justify-between text-white mb-4">
            <span className="text-sm font-bold">
              {c.shortTitle} — {lightboxIdx + 1} / {property.photos.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative w-full max-w-5xl flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + property.photos.length) % property.photos.length
                )
              }
              aria-label="Previous image"
              className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-lg flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={property.photos[lightboxIdx]}
              alt={`${c.shortTitle} full view ${lightboxIdx + 1}`}
              className="max-h-[78vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % property.photos.length)}
              aria-label="Next image"
              className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-lg flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      <Footer />
      <ChatWidget />
    </div>
  );
}
