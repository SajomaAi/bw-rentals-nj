import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageSquareText,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACT_INFO } from "@/data/properties";

interface EmailActionButtonProps {
  variant?: "outline" | "sidebar" | "footer";
  subject?: string;
  label?: string;
}

export function EmailActionButton({
  variant = "outline",
  subject = "BW Rentals NJ — Rental Inquiry",
  label,
}: EmailActionButtonProps) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const titleId = useId();

  const encodedEmail = encodeURIComponent(CONTACT_INFO.email);
  const encodedSubject = encodeURIComponent(subject);

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodedSubject}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedEmail}&su=${encodedSubject}`;
  const yahooHref = `https://compose.mail.yahoo.com/?to=${encodedEmail}&subject=${encodedSubject}`;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = CONTACT_INFO.email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      toast.success(t("emailModal.copiedToast"));
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleUseInquiryForm = () => {
    setOpen(false);
    const nameInput = document.querySelector<HTMLInputElement>(
      '#inquiry-form input[name="name"], form input[name="name"]'
    );
    const formContainer =
      document.getElementById("inquiry-form") || nameInput?.closest("form");
    formContainer?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      nameInput?.focus();
    }, 250);
  };

  const buttonText =
    label ?? (variant === "footer" ? CONTACT_INFO.email : t("contact.emailBtn"));

  const triggerClassName =
    variant === "sidebar"
      ? "w-full inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white py-2.5 px-4 rounded-full text-sm font-extrabold transition-colors cursor-pointer"
      : variant === "footer"
        ? "inline-flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-left"
        : "inline-flex items-center gap-2 border border-slate-200 hover:border-[#C21875] bg-white text-slate-800 hover:text-[#C21875] px-6 py-3.5 rounded-full text-sm font-bold transition-colors cursor-pointer";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={triggerClassName}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Mail
          className={
            variant === "footer" ? "w-4 h-4 text-[#E13C95]" : "w-4 h-4"
          }
        />
        <span>{buttonText}</span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setOpen(false)}
          >
            <div
              className="relative w-full max-w-md rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl p-6 sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("emailModal.close")}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-4 pr-8">
                <div className="w-11 h-11 rounded-2xl bg-[#FDF2F8] text-[#C21875] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    id={titleId}
                    className="font-display font-extrabold text-xl text-slate-900 leading-tight"
                  >
                    {t("emailModal.title")}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">
                    {t("emailModal.subtitle")}
                  </p>
                </div>
              </div>

              {/* Direct email address + 1-click Copy */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 mb-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {t("emailModal.addressLabel")}
                  </div>
                  <div className="font-bold text-slate-900 text-sm sm:text-base truncate select-all">
                    {CONTACT_INFO.email}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                    copied
                      ? "bg-emerald-600 text-white"
                      : "bg-[#C21875] hover:bg-[#A01160] text-white"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{t("emailModal.copied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t("emailModal.copy")}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Compose directly in Webmail or Default Mail App */}
              <div className="space-y-2.5 mb-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t("emailModal.composeLabel")}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 hover:border-[#C21875] hover:bg-[#FDF2F8]/50 px-4 py-2.5 text-sm font-bold text-slate-800 hover:text-[#C21875] transition-colors"
                  >
                    <span>{t("emailModal.gmail")}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={yahooHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 hover:border-[#C21875] hover:bg-[#FDF2F8]/50 px-4 py-2.5 text-sm font-bold text-slate-800 hover:text-[#C21875] transition-colors"
                  >
                    <span>{t("emailModal.yahoo")}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <a
                  href={mailtoHref}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C21875]" />
                  <span>{t("emailModal.defaultApp")}</span>
                </a>
              </div>

              {/* Quick jump to on-page Inquiry Form */}
              <div className="pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={handleUseInquiryForm}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white px-4 py-3 text-sm font-bold transition-colors cursor-pointer"
                >
                  <MessageSquareText className="w-4 h-4" />
                  <span>{t("emailModal.useForm")}</span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
