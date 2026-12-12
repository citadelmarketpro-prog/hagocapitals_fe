"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { AlertCircle, ArrowRight, BookOpen, CheckCircle2, ChevronDown, Clock3, Loader2, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReadyToInvest from "@/components/ReadyToInvest";
import { FadeUp, SlideIn } from "@/components/ScrollReveal";

const SUPPORT_EMAIL = "support@hagoscapital.com";

/* ── Countries ────────────────────────────────────────────────────── */
const COUNTRIES = [
  "Australia", "Austria", "Belgium", "Brazil", "Canada", "China", "Cyprus",
  "Denmark", "Finland", "France", "Germany", "Greece", "Hong Kong", "India",
  "Indonesia", "Ireland", "Israel", "Italy", "Japan", "Luxembourg", "Malaysia",
  "Malta", "Mexico", "Netherlands", "New Zealand", "Nigeria", "Norway",
  "Poland", "Portugal", "Saudi Arabia", "Singapore", "South Africa",
  "South Korea", "Spain", "Sweden", "Switzerland", "Thailand", "Turkey",
  "United Arab Emirates", "United Kingdom", "United States",
];

const EMPTY = { firstName: "", lastName: "", email: "", phone: "", company: "", country: "United States", message: "", website: "" };
type Form = typeof EMPTY;
type Status = "idle" | "sending" | "sent";

/* form field name → backend field name */
const API_FIELD: Record<string, keyof Form> = {
  first_name: "firstName", last_name: "lastName", email: "email", phone: "phone",
  company: "company", country: "country", message: "message",
};

export default function ContactUsPage() {
  const t = useTranslations("contactUsPage");
  const [form, setForm] = useState<Form>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof Form, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const name = e.target.name as keyof Form;
    setForm((f) => ({ ...f, [name]: e.target.value }));
    if (fieldErrors[name]) setFieldErrors((fe) => ({ ...fe, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    setFieldErrors({});
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: form.firstName, last_name: form.lastName, email: form.email, phone: form.phone,
          company: form.company, country: form.country, message: form.message, website: form.website,
        }),
      });
      if (res.ok) {
        setStatus("sent");
        setForm(EMPTY);
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (res.status === 400 && data?.errors) {
        const fe: Partial<Record<keyof Form, string>> = {};
        for (const [k, v] of Object.entries(data.errors as Record<string, string>)) {
          if (!API_FIELD[k]) continue;
          fe[API_FIELD[k]] = /required/i.test(v) ? t("fieldRequired") : k === "email" ? t("fieldEmail") : v;
        }
        setFieldErrors(fe);
        setError(t("errorFields"));
      } else {
        setError(res.status === 429 ? t("errorRateLimit") : t("errorGeneric"));
      }
    } catch {
      setError(t("errorGeneric"));
    }
    setStatus("idle");
  };

  const sending = status === "sending";

  return (
    <>
      <Navbar />

      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#eaf5f0] via-[#f6f9f7] to-white">
        {/* soft decorative glow */}
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-[#06811d]/10 blur-[120px]" />

        <div className="relative max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-10 pt-[104px] lg:pt-16 pb-16 lg:pb-24">
          <FadeUp className="text-center max-w-[680px] mx-auto mb-10 lg:mb-14">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#cfe8dd] px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#06811d]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#06811d]" /> {t("eyebrow")}
            </span>
            <h1 className="mt-5 text-[36px] sm:text-[46px] lg:text-[56px] leading-[1.06] font-bold text-[#001011]">{t("heading")}</h1>
            <p className="mt-4 text-[15px] lg:text-[17px] leading-[1.7] text-[#555555]">{t("subtitle")}</p>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] gap-5 lg:gap-6 items-stretch">
            {/* ── Info panel ── */}
            <SlideIn dir="left" className="h-full">
              <aside className="relative h-full overflow-hidden rounded-[26px] bg-[#001011] text-white p-7 lg:p-8 flex flex-col">
                <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-24 w-[260px] h-[260px] rounded-full bg-[#5fd17a]/15 blur-[60px]" />
                <h2 className="text-[24px] lg:text-[28px] font-bold leading-tight">{t("infoTitle")}</h2>
                <p className="mt-3 text-[14.5px] leading-[1.75] text-white/70">{t("infoBody")}</p>

                <ul className="mt-8 space-y-3 relative">
                  <InfoRow Icon={Mail} label={t("infoEmailLabel")}>
                    <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-[#5fd17a] transition-colors break-all">{SUPPORT_EMAIL}</a>
                  </InfoRow>
                  <InfoRow Icon={Clock3} label={t("infoResponseLabel")}>{t("infoResponseValue")}</InfoRow>
                  <InfoRow Icon={BookOpen} label={t("infoGuideLabel")}>
                    <Link href="/user-guide" className="inline-flex items-center gap-1.5 hover:text-[#5fd17a] transition-colors">
                      {t("infoGuideValue")} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </InfoRow>
                </ul>
              </aside>
            </SlideIn>

            {/* ── Form card ── */}
            <FadeUp className="h-full">
              <div className="h-full rounded-[26px] bg-white border border-[#e3ebe7] shadow-[0_30px_70px_-45px_rgba(0,16,17,0.45)] p-5 sm:p-7 lg:p-8">
                {status === "sent" ? (
                  <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center gap-4 py-10">
                    <span className="w-16 h-16 rounded-full bg-[#eaf5f0] text-[#06811d] flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </span>
                    <p className="text-[22px] font-bold text-[#001011]">{t("successTitle")}</p>
                    <p className="max-w-[380px] text-[15px] leading-[1.7] text-[#555555]">{t("successBody")}</p>
                    <button type="button" onClick={() => setStatus("idle")} className="mt-2 text-[14px] font-semibold text-[#06811d] underline underline-offset-4 decoration-[#06811d]/40 hover:decoration-[#06811d]">
                      {t("sendAnother")}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4 lg:gap-5">
                    {error && (
                      <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" /> {error}
                      </div>
                    )}

                    {/* honeypot — hidden from people, bots tend to fill it */}
                    <div aria-hidden className="absolute -left-[9999px] w-px h-px overflow-hidden">
                      <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} /></label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field id="firstName" label={t("firstName")} error={fieldErrors.firstName}>
                        <input id="firstName" name="firstName" type="text" autoComplete="given-name" required maxLength={80} value={form.firstName} onChange={handleChange} className={inputCls(!!fieldErrors.firstName)} />
                      </Field>
                      <Field id="lastName" label={t("lastName")} error={fieldErrors.lastName}>
                        <input id="lastName" name="lastName" type="text" autoComplete="family-name" required maxLength={80} value={form.lastName} onChange={handleChange} className={inputCls(!!fieldErrors.lastName)} />
                      </Field>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field id="email" label={t("email")} error={fieldErrors.email}>
                        <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={handleChange} className={inputCls(!!fieldErrors.email)} />
                      </Field>
                      <Field id="phone" label={t("phone")} optional={t("optional")} error={fieldErrors.phone}>
                        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={handleChange} className={inputCls(!!fieldErrors.phone)} />
                      </Field>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field id="company" label={t("company")} optional={t("optional")} error={fieldErrors.company}>
                        <input id="company" name="company" type="text" autoComplete="organization" maxLength={120} value={form.company} onChange={handleChange} className={inputCls(!!fieldErrors.company)} />
                      </Field>
                      <Field id="country" label={t("country")} error={fieldErrors.country}>
                        <div className="relative">
                          <select id="country" name="country" autoComplete="country-name" value={form.country} onChange={handleChange} className={`${inputCls(!!fieldErrors.country)} appearance-none pr-10 cursor-pointer`}>
                            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#777777]" />
                        </div>
                      </Field>
                    </div>

                    <Field id="message" label={t("message")} error={fieldErrors.message}>
                      <textarea id="message" name="message" required maxLength={5000} rows={6} value={form.message} onChange={handleChange} className={`${inputCls(!!fieldErrors.message)} h-auto py-3.5 resize-y min-h-[150px]`} />
                    </Field>

                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-fx btn-fx-primary mt-1 w-full h-[54px] rounded-full text-[15px] font-bold inline-flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-wait"
                    >
                      {sending ? (<><Loader2 className="w-4 h-4 animate-spin" /> {t("sending")}</>) : (<>{t("submit")} <ArrowRight className="w-4 h-4" /></>)}
                    </button>

                    <p className="text-center text-[12.5px] leading-[1.6] text-[#888888]">
                      {t("privacyNote")}{" "}
                      <Link href="/privacy-policy" className="font-semibold text-[#06811d] hover:underline">{t("privacyLink")}</Link>
                    </p>
                  </form>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <ReadyToInvest />
      <Footer />
    </>
  );
}

/* ── Form helpers ─────────────────────────────────────────────────── */
function inputCls(invalid: boolean) {
  return `w-full h-[52px] px-4 rounded-xl border bg-[#f7f9f8] text-[15px] text-[#001011] placeholder-[#aaaaaa] outline-none transition-colors focus:bg-white focus:ring-4 ${
    invalid
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
      : "border-[#e1e8e5] hover:border-[#c9d6d0] focus:border-[#06811d] focus:ring-[#06811d]/10"
  }`;
}

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 min-w-0">
      <label htmlFor={id} className="text-[13px] font-semibold text-[#2b2b2b]">
        {label}
        {optional && <span className="ml-1.5 font-normal text-[#999999]">({optional})</span>}
      </label>
      {children}
      {error && <p className="text-[12.5px] text-red-600">{error}</p>}
    </div>
  );
}

function InfoRow({ Icon, label, children }: { Icon: React.ComponentType<{ className?: string }>; label: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3.5 rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-3.5">
      <span className="w-10 h-10 shrink-0 rounded-xl bg-[#5fd17a]/15 text-[#5fd17a] flex items-center justify-center">
        <Icon className="w-5 h-5" />
      </span>
      <div className="min-w-0">
        <p className="text-[12px] uppercase tracking-[0.12em] text-white/50">{label}</p>
        <div className="mt-0.5 text-[15px] font-semibold text-white">{children}</div>
      </div>
    </li>
  );
}
