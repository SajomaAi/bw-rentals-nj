import { Calendar, MapPin, PawPrint, Search, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { HERO_IMAGE_URL } from "@/data/properties";

export interface HeroFilterState {
  location: "all" | "robbinsville" | "east-windsor";
  stay: "1+" | "3-6" | "6-12" | "12+";
  petsOnly: boolean;
}

interface HeroSearchProps {
  filters: HeroFilterState;
  onChange: (next: HeroFilterState) => void;
  onExplore: () => void;
}

export function HeroSearch({ filters, onChange, onExplore }: HeroSearchProps) {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-slate-900">
      {/* Bright sunlit Central NJ Hero Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE_URL}
          alt="Sunlit Central New Jersey furnished homes neighborhood"
          className="w-full h-full object-cover object-center"
        />
        {/* Crisp daylight-preserving scrim for effortless white text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.48) 0%, rgba(15,23,42,0.58) 55%, rgba(15,23,42,0.72) 100%)",
          }}
        />
      </div>

      <div className="relative container py-14 sm:py-20 lg:py-24">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/25 text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{t("hero.eyebrow")}</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] text-white leading-[1.08] tracking-tight drop-shadow-sm mb-4 max-w-4xl mx-auto">
            {t("hero.title")}
          </h1>

          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed">
            {t("hero.subtitle")}
          </p>

          {/* CozyCozy-style Floating White Pill Quick-Finder Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onExplore();
            }}
            className="bg-white rounded-3xl lg:rounded-full p-2.5 lg:p-2 cozy-pill-shadow w-full mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1.28fr_0.82fr_1.3fr_auto] items-center gap-2 lg:gap-0">
              {/* Location Field */}
              <label className="flex items-center gap-3 px-4 py-2.5 lg:py-2 rounded-2xl lg:rounded-full hover:bg-slate-50 transition-colors text-left lg:border-r border-slate-200">
                <span className="w-9 h-9 rounded-full bg-[#FDF2F8] text-[#C21875] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    {t("hero.filterLocation")}
                  </span>
                  <select
                    value={filters.location}
                    onChange={(e) =>
                      onChange({
                        ...filters,
                        location: e.target.value as HeroFilterState["location"],
                      })
                    }
                    className="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none truncate"
                  >
                    <option value="all">{t("hero.allLocations")}</option>
                    <option value="east-windsor">East Windsor, NJ ($5,500/mo)</option>
                    <option value="robbinsville">Robbinsville, NJ ($3,300/mo)</option>
                  </select>
                </div>
              </label>

              {/* Stay Length Field */}
              <label className="flex items-center gap-3 px-4 py-2.5 lg:py-2 rounded-2xl lg:rounded-full hover:bg-slate-50 transition-colors text-left lg:border-r border-slate-200">
                <span className="w-9 h-9 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    {t("hero.filterStay")}
                  </span>
                  <select
                    value={filters.stay}
                    onChange={(e) =>
                      onChange({
                        ...filters,
                        stay: e.target.value as HeroFilterState["stay"],
                      })
                    }
                    className="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none"
                  >
                    <option value="1+">{t("hero.stay1plus")}</option>
                    <option value="3-6">{t("hero.stay3to6")}</option>
                    <option value="6-12">{t("hero.stay6to12")}</option>
                    <option value="12+">{t("hero.stay12plus")}</option>
                  </select>
                </div>
              </label>

              {/* Pet Filter Field */}
              <label className="flex items-center gap-3 px-4 py-2.5 lg:py-2 rounded-2xl lg:rounded-full hover:bg-slate-50 transition-colors text-left">
                <span className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <PawPrint className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    {t("hero.filterPets")}
                  </span>
                  <select
                    value={filters.petsOnly ? "yes" : "any"}
                    onChange={(e) =>
                      onChange({
                        ...filters,
                        petsOnly: e.target.value === "yes",
                      })
                    }
                    className="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none"
                  >
                    <option value="any">{t("hero.petsAny")}</option>
                    <option value="yes">{t("hero.petsYes")}</option>
                  </select>
                </div>
              </label>

              {/* Vibrant Magenta Search CTA Button */}
              <button
                type="submit"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-[#C21875] hover:bg-[#A01160] active:scale-[0.98] text-white font-display font-bold text-sm sm:text-base px-7 py-3.5 rounded-2xl lg:rounded-full transition-all shadow-md hover:shadow-lg"
              >
                <Search className="w-4 h-4" strokeWidth={2.5} />
                <span>{t("hero.searchBtn")}</span>
              </button>
            </div>
          </form>

          {/* Direct quick price pills below search bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={() => {
                onChange({ ...filters, location: "east-windsor", petsOnly: false });
                onExplore();
              }}
              className="inline-flex items-center gap-2 bg-white/95 hover:bg-white text-slate-900 px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>East Windsor • 3 Bed / 2 Bath</span>
              <span className="text-[#C21875] font-extrabold">$5,500/mo</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onChange({ ...filters, location: "robbinsville", petsOnly: false });
                onExplore();
              }}
              className="inline-flex items-center gap-2 bg-white/95 hover:bg-white text-slate-900 px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Robbinsville • 2 Bed / 1 Bath</span>
              <span className="text-[#C21875] font-extrabold">$3,300/mo</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
