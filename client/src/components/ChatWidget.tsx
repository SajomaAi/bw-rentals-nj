import { useState, useRef, useEffect } from "react";
import { MessageCircle, Send, X, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getAssistantReply } from "@/data/assistant";

interface ChatMessage {
  role: "bot" | "user";
  text: string;
}

export function ChatWidget() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getAssistantReply(trimmed, lang);
    setMessages((prev) => [...prev, { role: "user", text: trimmed }, { role: "bot", text: reply }]);
    setInput("");
  };

  const quickQuestions = [t("chat.q1"), t("chat.q2"), t("chat.q3"), t("chat.q4")];

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[340px] sm:w-[370px] max-w-[calc(100vw-2rem)] bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#C21875] to-[#D61F7C] text-white px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-amber-300" />
              </span>
              <div>
                <div className="font-display font-extrabold text-sm leading-tight">
                  {t("chat.title")}
                </div>
                <div className="text-[11px] text-white/85 font-medium">{t("chat.status")}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="p-4 space-y-3 max-h-80 overflow-y-auto bg-slate-50/70">
            <div className="bg-white border border-slate-200/80 rounded-2xl rounded-tl-sm px-4 py-3 text-xs sm:text-sm text-slate-700 leading-relaxed shadow-2xs">
              {t("chat.welcome")}
            </div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="text-xs font-semibold bg-[#FDF2F8] hover:bg-[#C21875] text-[#C21875] hover:text-white border border-[#C21875]/20 px-3 py-1.5 rounded-full transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm whitespace-pre-line leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#C21875] text-white rounded-tr-sm font-medium"
                      : "bg-white border border-slate-200/80 text-slate-700 rounded-tl-sm shadow-2xs"
                  }`}
                >
                  {msg.text.replace(/\*\*/g, "")}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("chat.placeholder")}
              className="flex-1 bg-slate-100 rounded-full px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C21875]/30"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-[#C21875] hover:bg-[#A01160] text-white flex items-center justify-center shrink-0 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating trigger pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open BW Rentals chat assistant"
        className="w-14 h-14 rounded-full bg-[#C21875] hover:bg-[#A01160] text-white shadow-xl hover:shadow-2xl flex items-center justify-center transition-all hover:scale-105 active:scale-95"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
}
