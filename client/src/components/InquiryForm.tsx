import { useId, useState } from "react";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_INFO } from "@/data/properties";

interface InquiryFormProps {
  defaultProperty?: "robbinsville" | "east-windsor" | "both";
}

export function InquiryForm({ defaultProperty = "both" }: InquiryFormProps) {
  const { t } = useLanguage();
  const fieldId = useId();
  const [selectedProperty, setSelectedProperty] = useState(defaultProperty);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const propertySubjectMap = {
    "east-windsor": "East Windsor Home ($5,500/mo)",
    robbinsville: "Robbinsville Suite ($3,300/mo)",
    both: "Both NJ Residences (East Windsor & Robbinsville)",
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });
      let isSuccess = response.ok;
      if (isSuccess) {
        try {
          const data = await response.json();
          if (data && data.success === false) {
            isSuccess = false;
          }
        } catch {
          // Keep response.ok when response has no JSON body
        }
      }
      if (isSuccess) {
        setStatus("success");
        form.reset();
        setTimeout(() => setStatus("idle"), 7000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      id="inquiry-form"
      className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 cozy-card-shadow"
    >
      <div className="mb-6">
        <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#C21875] bg-[#FDF2F8] px-3 py-1 rounded-full mb-2">
          {t("form.title")}
        </span>
        <h3 className="font-display font-extrabold text-2xl text-slate-900">
          {t("form.subtitle")}
        </h3>
      </div>

      {status === "success" ? (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <p className="text-emerald-900 font-bold text-base">{t("form.success")}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="hidden" name="access_key" value={CONTACT_INFO.web3formsKey} />
          <input
            type="hidden"
            name="subject"
            value={`BW Rentals NJ — Inquiry for ${propertySubjectMap[selectedProperty]}`}
          />
          <input type="hidden" name="from_name" value="BW Rentals NJ Website" />
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            style={{ display: "none" }}
            tabIndex={-1}
            aria-hidden="true"
          />

          <div>
            <label
              htmlFor={`${fieldId}-property`}
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              {t("form.propertyLabel")}
            </label>
            <select
              id={`${fieldId}-property`}
              name="property"
              value={selectedProperty}
              onChange={(e) =>
                setSelectedProperty(e.target.value as "robbinsville" | "east-windsor" | "both")
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-semibold text-slate-900 focus:bg-white focus:border-[#C21875] focus:ring-2 focus:ring-[#C21875]/15 focus:outline-none transition-all"
            >
              <option value="east-windsor">East Windsor, NJ — $5,500/month (3 Bed / 2 Bath)</option>
              <option value="robbinsville">Robbinsville, NJ — $3,300/month (2 Bed / 1 Bath)</option>
              <option value="both">{t("form.bothProperties")}</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={`${fieldId}-name`}
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                {t("form.name")} *
              </label>
              <input
                id={`${fieldId}-name`}
                type="text"
                name="name"
                required
                placeholder={t("form.namePh")}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#C21875] focus:ring-2 focus:ring-[#C21875]/15 focus:outline-none transition-all"
              />
            </div>

            <div>
              <label
                htmlFor={`${fieldId}-phone`}
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                {t("form.phone")} *
              </label>
              <input
                id={`${fieldId}-phone`}
                type="tel"
                name="phone"
                required
                placeholder={t("form.phonePh")}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#C21875] focus:ring-2 focus:ring-[#C21875]/15 focus:outline-none transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={`${fieldId}-email`}
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                {t("form.email")} *
              </label>
              <input
                id={`${fieldId}-email`}
                type="email"
                name="email"
                required
                placeholder={t("form.emailPh")}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#C21875] focus:ring-2 focus:ring-[#C21875]/15 focus:outline-none transition-all"
              />
            </div>

            <div>
              <label
                htmlFor={`${fieldId}-movein`}
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                {t("form.moveIn")}
              </label>
              <input
                id={`${fieldId}-movein`}
                type="date"
                name="move_in_date"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-[#C21875] focus:ring-2 focus:ring-[#C21875]/15 focus:outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${fieldId}-message`}
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              {t("form.message")} *
            </label>
            <textarea
              id={`${fieldId}-message`}
              name="message"
              required
              rows={4}
              placeholder={t("form.messagePh")}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#C21875] focus:ring-2 focus:ring-[#C21875]/15 focus:outline-none transition-all resize-none"
            />
          </div>

          {status === "error" && (
            <div className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 p-3.5 text-sm text-red-700 font-medium">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{t("form.error")}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#C21875] hover:bg-[#A01160] disabled:opacity-60 text-white font-display font-bold text-base py-3.5 px-6 rounded-full shadow-md hover:shadow-lg transition-all"
          >
            <Send className="w-4 h-4" />
            <span>{status === "sending" ? t("form.sending") : t("form.submit")}</span>
          </button>

          <p className="text-xs text-slate-600 leading-relaxed pt-1">
            {t("form.privacyNotice")}
          </p>
        </form>
      )}
    </div>
  );
}
