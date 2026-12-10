import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "./Button";
import { CATEGORIES, SITE_CONFIG, buildWhatsAppUrl } from "../data/site";
import { trackEvent } from "../lib/analytics";

export type EnquiryType =
  | "Toy availability"
  | "Birthday"
  | "Return gifts"
  | "Bulk or school order"
  | "General";

interface EnquiryFormProps {
  defaultType?: EnquiryType;
  defaultCategory?: string;
  onSuccessClose?: () => void;
}

const ENQUIRY_TYPES: EnquiryType[] = [
  "Toy availability",
  "Birthday",
  "Return gifts",
  "Bulk or school order",
  "General",
];

const BUDGET_OPTIONS = [
  "Under ₹1,000",
  "₹1,000 – ₹2,500",
  "₹2,500 – ₹6,000",
  "₹6,000+",
  "Bulk / Per-child budget",
];

export function EnquiryForm({
  defaultType = "Toy availability",
  defaultCategory = "",
  onSuccessClose,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(defaultType);
  const [toyOrCategory, setToyOrCategory] = useState(defaultCategory);
  const [budget, setBudget] = useState("₹1,000 – ₹2,500");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [lastSubmitAt, setLastSubmitAt] = useState(0);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Honeypot bot check
    if (honeypot.trim() !== "") {
      setSubmittedUrl(buildWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}`));
      return;
    }

    // Simple 15s rate limit
    const now = Date.now();
    if (now - lastSubmitAt < 15_000) {
      setErrorMsg("Please wait a few seconds before sending another enquiry.");
      return;
    }

    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, "").replace(/^91/, "");

    if (cleanName.length < 2) {
      setErrorMsg("Please enter your name (for adults/parents).");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(digits)) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setSubmitting(true);
    setLastSubmitAt(now);

    const payload = {
      name: cleanName,
      phone: `+91${digits}`,
      enquiryType,
      toyOrCategory: toyOrCategory.trim() || "Not specified",
      budget,
      message: message.trim() || "—",
      submittedAt: new Date().toISOString(),
    };

    // Optional Google Apps Script webhook
    if (SITE_CONFIG.enquiryWebhookUrl) {
      try {
        await fetch(SITE_CONFIG.enquiryWebhookUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch {
        // Proceed smoothly to WhatsApp fallback even if webhook is unreachable
      }
    }

    const waText = [
      `Hello ${SITE_CONFIG.brandName}, new website enquiry:`,
      `• Name: ${payload.name}`,
      `• Phone: ${payload.phone}`,
      `• Type: ${payload.enquiryType}`,
      `• Toy / Category: ${payload.toyOrCategory}`,
      `• Budget: ${payload.budget}`,
      `• Note: ${payload.message}`,
    ].join("\n");

    const waUrl = buildWhatsAppUrl(waText);
    trackEvent("enquiry_submit", { enquiryType });
    trackEvent("whatsapp_click", { source: "enquiry_form" });

    setSubmitting(false);
    setSubmittedUrl(waUrl);

    // Open WhatsApp in new tab safely
    const win = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!win) {
      // Pop-up blocked: user still sees the direct WhatsApp button in the success box
    }
  };

  if (submittedUrl) {
    return (
      <div className="rounded-[24px] border border-[#7DD3B0] bg-[#E5F7F0] p-6 text-[#151A3D]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-[#151A3D]" aria-hidden="true" />
          <div>
            <h4 className="font-display text-xl font-bold">Enquiry ready for WhatsApp</h4>
            <p className="mt-1.5 text-sm text-[#151A3D]/80">
              If WhatsApp did not open automatically, tap below to send your enquiry directly to{" "}
              <span className="font-bold tabular-nums">{SITE_CONFIG.phoneDisplay}</span>.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#151A3D] px-5 py-2.5 text-sm font-bold text-[#FFF9F0]"
              >
                <MessageCircle className="h-4 w-4 text-[#FFC83D]" aria-hidden="true" />
                Open WhatsApp Chat
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmittedUrl(null);
                  setMessage("");
                  onSuccessClose?.();
                }}
                className="min-h-[44px] rounded-2xl border border-[#151A3D]/20 bg-white px-4 py-2 text-sm font-bold text-[#151A3D] cursor-pointer"
              >
                Send another
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
      <p className="text-xs font-semibold leading-relaxed text-[#5A5F7A]">
        For parents & adult gift-buyers only. We never store children&apos;s personal details.
      </p>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="kte-website-check">Leave empty</label>
        <input
          id="kte-website-check"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-3.5 sm:gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-bold text-[#151A3D]">
            Your Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Parent or buyer name"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#151A3D]/15 bg-white px-3.5 text-base sm:text-sm text-[#151A3D]"
          />
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-xs font-bold text-[#151A3D]">
            Mobile / WhatsApp Number (10 digits) *
          </label>
          <input
            id="enq-phone"
            type="tel"
            inputMode="numeric"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 9876543210"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#151A3D]/15 bg-white px-3.5 text-base sm:text-sm text-[#151A3D] tabular-nums"
          />
        </div>
      </div>

      <div className="grid gap-3.5 sm:gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-type" className="block text-xs font-bold text-[#151A3D]">
            Enquiry Type
          </label>
          <select
            id="enq-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
            className="mt-1.5 h-11 w-full rounded-xl border border-[#151A3D]/15 bg-white px-3.5 text-base sm:text-sm font-semibold text-[#151A3D]"
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-budget" className="block text-xs font-bold text-[#151A3D]">
            Approximate Budget
          </label>
          <select
            id="enq-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-[#151A3D]/15 bg-white px-3.5 text-base sm:text-sm font-semibold text-[#151A3D]"
          >
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enq-toy" className="block text-xs font-bold text-[#151A3D]">
          Toy or Category (optional)
        </label>
        <input
          id="enq-toy"
          type="text"
          list="kte-category-suggestions"
          value={toyOrCategory}
          onChange={(e) => setToyOrCategory(e.target.value)}
          placeholder="e.g. Electric Ride-on Jeep, Hot Wheels, 25 return gifts"
          className="mt-1.5 h-11 w-full rounded-xl border border-[#151A3D]/15 bg-white px-3.5 text-base sm:text-sm text-[#151A3D]"
        />
        <datalist id="kte-category-suggestions">
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.title} />
          ))}
        </datalist>
      </div>

      <div>
        <label htmlFor="enq-msg" className="block text-xs font-bold text-[#151A3D]">
          Message (age group, date needed, quantity, etc.)
        </label>
        <textarea
          id="enq-msg"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you are looking for..."
          className="mt-1.5 w-full rounded-xl border border-[#151A3D]/15 bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#151A3D]"
        />
      </div>

      {errorMsg && (
        <p role="alert" className="text-sm font-bold text-[#FF6B57]">
          {errorMsg}
        </p>
      )}

      <Button
        type="submit"
        variant="sunshine"
        size="lg"
        disabled={submitting}
        className="w-full px-4! sm:px-7! text-sm sm:text-base whitespace-normal! sm:whitespace-nowrap! text-center leading-snug"
      >
        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{submitting ? "Preparing WhatsApp..." : "Submit & Continue on WhatsApp"}</span>
      </Button>
    </form>
  );
}
