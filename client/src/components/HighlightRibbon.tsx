import {
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  ShieldCheck,
  Sofa,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function HighlightRibbon() {
  const { t } = useLanguage();

  const items = [
    { icon: Sofa, label: t("ribbon.furnished") },
    { icon: Zap, label: t("ribbon.utilities") },
    { icon: Briefcase, label: t("ribbon.corporate") },
    { icon: ShieldCheck, label: t("ribbon.insurance") },
    { icon: CalendarCheck, label: t("ribbon.minLease") },
    { icon: CheckCircle2, label: t("ribbon.direct") },
  ];

  return (
    <div className="bg-gradient-to-r from-[#B5136B] via-[#C21875] to-[#D61F7C] text-white">
      <div className="container py-3.5">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-6 gap-y-2.5">
          {items.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-tight text-white/95"
            >
              <Icon className="w-4 h-4 text-amber-300 shrink-0" strokeWidth={2.2} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
