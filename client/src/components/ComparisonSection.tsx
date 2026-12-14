import { Link } from "wouter";
import { ArrowRight, MapPin, Navigation } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getPropertyById } from "@/data/properties";

export function ComparisonSection() {
  const { lang, t } = useLanguage();
  const ew = getPropertyById("east-windsor")!;
  const robb = getPropertyById("robbinsville")!;
  const rc = robb.copy[lang];
  const ec = ew.copy[lang];

  const rows = [
    {
      label: t("compare.monthlyRate"),
      r: `${robb.priceFormatted}${t("props.perMonth")}`,
      e: `${ew.priceFormatted}${t("props.perMonth")}`,
      highlight: true,
    },
    {
      label: t("compare.layout"),
      r: `${robb.beds} ${t("props.beds")} • ${robb.baths} ${t("props.bath")}`,
      e: `${ew.beds} ${t("props.beds")} • ${ew.baths} ${t("props.baths")}`,
    },
    {
      label: t("compare.homeType"),
      r: lang === "en" ? "Private Lower-Level Suite" : "Suite Privada en Planta Baja",
      e: lang === "en" ? "Private Standalone Single-Family Home" : "Casa Unifamiliar Privada Independiente",
    },
    {
      label: t("compare.utilities"),
      r: rc.utilitiesShort,
      e: ec.utilitiesShort,
    },
    {
      label: t("compare.pets"),
      r: rc.petsShort,
      e: ec.petsShort,
    },
    {
      label: t("compare.outdoor"),
      r: rc.outdoorShort,
      e: ec.outdoorShort,
    },
    {
      label: t("compare.lease"),
      r: rc.leaseShort,
      e: ec.leaseShort,
    },
    {
      label: t("compare.ownerNote"),
      r: rc.ownerNote,
      e: ec.ownerNote,
    },
  ];

  const corridors =
    lang === "en"
      ? [
          { place: "The Peddie School (Hightstown)", time: "5–10 min" },
          { place: "Princeton University, Rider, TCNJ & Rutgers", time: "15–25 min" },
          { place: "Six Flags Great Adventure", time: "15–20 min" },
          { place: "Jersey Shore Beaches (Belmar, Asbury Park)", time: "35–40 min" },
          { place: "NJ Turnpike (Exits 7A & 8) & NJ Transit to NYC", time: "5–15 min" },
        ]
      : [
          { place: "The Peddie School (Hightstown)", time: "5–10 min" },
          { place: "Universidad de Princeton, Rider, TCNJ y Rutgers", time: "15–25 min" },
          { place: "Six Flags Great Adventure", time: "15–20 min" },
          { place: "Playas de Jersey Shore (Belmar, Asbury Park)", time: "35–40 min" },
          { place: "NJ Turnpike (Salidas 7A y 8) y NJ Transit a NYC", time: "5–15 min" },
        ];

  return (
    <section id="compare" className="py-16 sm:py-20 bg-slate-50/90 border-y border-slate-200/70">
      <div className="container">
        <div className="max-w-2xl mb-10">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#C21875] bg-[#FDF2F8] px-3 py-1 rounded-full mb-3">
            {t("compare.eyebrow")}
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
            {t("compare.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1.6fr_1fr] gap-8 items-start">
          {/* Side-by-side table */}
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden cozy-card-shadow">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-slate-300 w-[26%]">
                      {t("compare.feature")}
                    </th>
                    <th className="py-4 px-5 w-[37%] bg-[#C21875]">
                      <div className="font-display font-extrabold text-base">East Windsor, NJ</div>
                      <div className="text-xs font-semibold text-white/90">$5,500{t("props.perMonth")}</div>
                    </th>
                    <th className="py-4 px-5 w-[37%]">
                      <div className="font-display font-extrabold text-base">Robbinsville, NJ</div>
                      <div className="text-xs font-semibold text-amber-300">$3,300{t("props.perMonth")}</div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {rows.map((row) => (
                    <tr key={row.label} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-5 font-bold text-slate-700 align-top">
                        {row.label}
                      </td>
                      <td
                        className={`py-3.5 px-5 align-top bg-[#FDF2F8]/35 ${
                          row.highlight
                            ? "font-display font-extrabold text-lg text-[#C21875]"
                            : "text-slate-700 font-medium"
                        }`}
                      >
                        {row.e}
                      </td>
                      <td
                        className={`py-3.5 px-5 align-top ${
                          row.highlight
                            ? "font-display font-extrabold text-lg text-[#C21875]"
                            : "text-slate-600 font-medium"
                        }`}
                      >
                        {row.r}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 border-t border-slate-100">
              <Link
                href="/east-windsor"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#C21875] hover:bg-[#A01160] text-white text-sm font-bold shadow-xs transition-colors"
              >
                <span>East Windsor</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/robbinsville"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full border border-slate-300 bg-white hover:border-[#C21875] text-slate-800 hover:text-[#C21875] text-sm font-bold transition-colors"
              >
                <span>Robbinsville</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Central NJ Connectivity Card */}
          <div className="bg-gradient-to-br from-[#C21875] via-[#B5136B] to-[#8E1058] text-white rounded-3xl p-7 cozy-card-shadow">
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center mb-4">
              <Navigation className="w-5 h-5 text-amber-300" />
            </div>
            <h3 className="font-display font-extrabold text-2xl mb-2">
              {lang === "en"
                ? "Near Top Schools, Universities, Six Flags & NJ Beaches"
                : "Cerca de Escuelas, Universidades, Six Flags y Playas de NJ"}
            </h3>
            <p className="text-sm text-white/85 leading-relaxed mb-6">
              {lang === "en"
                ? "Two completely separate Central NJ properties right in the heart of Mercer County — minutes from The Peddie School, Princeton and regional universities, Six Flags Great Adventure, Jersey Shore beaches, and NYC/Philly transit."
                : "Dos propiedades completamente separadas en el corazón del condado de Mercer — a minutos de The Peddie School, Princeton y universidades de la región, Six Flags Great Adventure, las playas de Jersey Shore y trenes a NYC y Filadelfia."}
            </p>

            <div className="space-y-2.5">
              {corridors.map((item) => (
                <div
                  key={item.place}
                  className="flex items-center justify-between gap-3 bg-white/12 backdrop-blur-xs border border-white/15 rounded-2xl px-4 py-3"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-semibold">
                    <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                    {item.place}
                  </span>
                  <span className="text-xs font-extrabold bg-white text-[#C21875] px-2.5 py-1 rounded-full shrink-0">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
