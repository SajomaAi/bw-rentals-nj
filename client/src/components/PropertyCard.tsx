import { useState } from "react";
import { Link } from "wouter";
import {
  Bath,
  BedDouble,
  Calendar,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  PawPrint,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { PropertyData } from "@/data/properties";

interface PropertyCardProps {
  property: PropertyData;
  onQuickInquire?: (propertyId: PropertyData["id"]) => void;
}

export function PropertyCard({ property, onQuickInquire }: PropertyCardProps) {
  const { lang, t } = useLanguage();
  const c = property.copy[lang];
  const [photoIdx, setPhotoIdx] = useState(0);
  const previewPhotos = property.photos.slice(0, 6);

  const prevPhoto = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIdx((i) => (i === 0 ? previewPhotos.length - 1 : i - 1));
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIdx((i) => (i === previewPhotos.length - 1 ? 0 : i + 1));
  };

  return (
    <article className="group bg-white rounded-3xl border border-slate-200/90 overflow-hidden cozy-card-shadow hover:cozy-card-shadow-hover hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Photo Carousel Header */}
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <Link href={property.slug} className="block w-full h-full">
          <img
            src={previewPhotos[photoIdx]}
            alt={`${c.shortTitle} — ${c.town}, ${c.state}`}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Top badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 bg-[#15803D] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            {c.availabilityBadge}
          </span>
          <span className="inline-flex items-center gap-1 bg-slate-950/70 backdrop-blur-xs text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            <Camera className="w-3.5 h-3.5" />
            {property.photos.length} {t("props.photos")}
          </span>
        </div>

        {/* Carousel arrows */}
        <button
          type="button"
          onClick={prevPhoto}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={nextPhoto}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-950/45 backdrop-blur-xs px-2.5 py-1 rounded-full">
          {previewPhotos.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setPhotoIdx(idx);
              }}
              aria-label={`Photo ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === photoIdx ? "w-5 bg-white" : "w-1.5 bg-white/55 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Highlight pills (CozyCozy emerald + magenta tag energy) */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1 bg-[#FDF2F8] text-[#C21875] text-xs font-bold px-3 py-1 rounded-full">
            {property.petFriendly ? (
              <PawPrint className="w-3.5 h-3.5" />
            ) : (
              <Zap className="w-3.5 h-3.5" />
            )}
            {c.badgePrimary}
          </span>
          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">
            {c.badgeSecondary}
          </span>
        </div>

        <Link href={property.slug} className="group/title block">
          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 group-hover/title:text-[#C21875] transition-colors leading-snug mb-1.5">
            {c.title}
          </h3>
        </Link>

        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 mb-4">
          <MapPin className="w-4 h-4 text-[#C21875]" />
          <span>{c.typeLabel}</span>
        </p>

        {/* Key Specs Row */}
        <div className="grid grid-cols-3 gap-2 bg-slate-50 border border-slate-100 rounded-2xl p-3 mb-4">
          <div className="flex items-center gap-2">
            <BedDouble className="w-4 h-4 text-[#C21875] shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-slate-800">
              {property.beds} {t("props.beds")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="w-4 h-4 text-[#C21875] shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-slate-800">
              {property.baths} {property.baths === 1 ? t("props.bath") : t("props.baths")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-slate-800">
              {t("props.minStay")}
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-4">{c.summary}</p>

        {/* Bullet Highlights */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
          {c.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-medium">
              <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3" strokeWidth={3} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* CozyCozy-style Footer Pricing + Show Pill CTA */}
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
              {t("props.from")}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950">
                {property.priceFormatted}
              </span>
              <span className="text-sm font-semibold text-slate-500">
                {t("props.perMonth")}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onQuickInquire && (
              <button
                type="button"
                onClick={() => onQuickInquire(property.id)}
                className="px-4 py-2.5 rounded-full border border-slate-200 hover:border-[#C21875] text-slate-700 hover:text-[#C21875] text-sm font-bold transition-colors"
              >
                {t("props.inquireNow")}
              </button>
            )}
            <Link
              href={property.slug}
              className="inline-flex items-center justify-center bg-[#C21875] hover:bg-[#A01160] text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-sm hover:shadow-md transition-all"
            >
              {t("props.viewDetails")}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
