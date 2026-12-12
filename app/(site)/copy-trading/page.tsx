import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CopyTrader™",
  description:
    "CopyTrader™ by HagosCapital: find top Leaders, copy their trades automatically in real time and stay in full control of your money.",
  openGraph: {
    title: "CopyTrader™ | HagosCapital",
    description:
      "Find top Leaders and copy their trades automatically in real time, with full control over your money.",
    url: "https://hagoscapital.com/copy-trading",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "HagosCapital — Copy Trading Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CopyTrader™ | HagosCapital",
    description:
      "Find top Leaders and copy their trades automatically in real time, with full control over your money.",
    images: ["/opengraph-image.png"],
  },
};

import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  ArrowRight, CheckCircle2, Layers, PauseCircle, Search, ShieldCheck, SlidersHorizontal, TrendingUp, UsersRound, Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FadeUp, SlideIn, Stagger, StaggerItem } from "@/components/ScrollReveal";
import WhyFAQ from "@/components/why/WhyFAQ";

/* Shared bits of the site's style system (matches /smart-portfolio) */
const WRAP = "max-w-[1180px] mx-auto px-6 lg:px-10";
const H2 = "text-[30px] sm:text-[38px] lg:text-[46px] leading-[1.1] font-normal text-[#001011]";
const BODY = "text-[15px] lg:text-[17px] leading-[1.8] text-[#444444]";
const PILL = "btn-fx btn-fx-primary inline-flex items-center gap-2 h-[52px] px-9 rounded-full text-[15px] font-bold";
const TEXT_LINK = "font-semibold text-[#06811d] underline decoration-[#06811d]/40 underline-offset-4 hover:decoration-[#06811d] transition-colors";

function Heading({ light, bold, className = "" }: { light: string; bold: string; className?: string }) {
  return (
    <h2 className={`${H2} ${className}`}>
      {light} <strong className="font-bold">{bold}</strong>
    </h2>
  );
}

function RiskBars({ level }: { level: number }) {
  return (
    <span className="flex gap-[3px]" aria-hidden>
      {Array.from({ length: 7 }, (_, i) => (
        <span
          key={i}
          className={`w-[5px] h-3.5 rounded-sm ${i < level ? (level <= 3 ? "bg-[#06811d]" : level <= 5 ? "bg-[#e0a800]" : "bg-[#d9534f]") : "bg-[#e3ebe7]"}`}
        />
      ))}
    </span>
  );
}

/* ── Live Leaders from the backend (same public endpoint as the homepage) ── */
type PublicTrader = {
  id: number;
  name: string;
  desc: string;
  avatar_url: string | null;
  color: string;
  initials: string;
  profit: string;
  roi: string;
  copiers: number;
  risk: string; // "Conservative" | "Swing trader" | "Aggressive"
  market_category: string;
  win_rate: number | null;
};

const BACKEND_ORIGIN = (process.env.BACKEND_ORIGIN ?? "http://localhost:8000").replace(/\/$/, "");

async function getLeaders(): Promise<PublicTrader[]> {
  try {
    const res = await fetch(`${BACKEND_ORIGIN}/api/traders/public/`, { next: { revalidate: 300 } });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

const RISK_LEVEL: Record<string, number> = { Conservative: 2, "Swing trader": 4, Aggressive: 6 };
const ACRONYMS: Record<string, string> = { etf: "ETFs", etfs: "ETFs", fx: "FX", cfd: "CFDs", cfds: "CFDs" };
const titleCase = (s: string) =>
  ACRONYMS[s.toLowerCase()] ?? s.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

function Avatar({ trader, size }: { trader: PublicTrader; size: number }) {
  return (
    <span
      className="relative shrink-0 rounded-full overflow-hidden flex items-center justify-center text-white font-bold"
      style={{ width: size, height: size, background: trader.color, fontSize: size * 0.34 }}
    >
      {trader.avatar_url ? (
        <Image src={trader.avatar_url} alt="" fill className="object-cover" sizes={`${size}px`} />
      ) : (
        trader.initials
      )}
    </span>
  );
}

export default async function CopyTraderPage() {
  const t = await getTranslations("copyTraderPage");
  const leaders = await getLeaders();
  const top = leaders[0];
  const fmt = new Intl.NumberFormat("en-US");

  const STEPS = [
    { Icon: Search, title: t("how1Title"), body: t("how1Body") },
    { Icon: SlidersHorizontal, title: t("how2Title"), body: t("how2Body") },
    { Icon: Zap, title: t("how3Title"), body: t("how3Body") },
  ];

  const LEADERS = leaders.slice(0, 8);

  const FEATURES = [
    { Icon: Zap,         bg: "#eaf5f0", fg: "#06811d", title: t("feat1Title"), body: t("feat1Body") },
    { Icon: Layers,      bg: "#001011", fg: "#ffffff", title: t("feat2Title"), body: t("feat2Body") },
    { Icon: ShieldCheck, bg: "#fbd96b", fg: "#001011", title: t("feat3Title"), body: t("feat3Body") },
    { Icon: UsersRound,  bg: "#06811d", fg: "#ffffff", title: t("feat4Title"), body: t("feat4Body") },
  ];

  const FIND_POINTS = [t("find1"), t("find2"), t("find3"), t("find4")];
  const CONTROL_POINTS = [t("control1"), t("control2"), t("control3")];
  const FAQ = [1, 2, 3, 4, 5].map((n) => ({ q: t(`faq${n}Q`), a: t(`faq${n}A`) }));
  const START = [t("start1"), t("start2"), t("start3")];

  return (
    <>
      <Navbar />

      {/* ── 1. Hero ─────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden bg-white">
        <div className="absolute inset-0 pointer-events-none">
          <Image src="/images/hero-bg.png" alt="" fill className="object-cover" style={{ opacity: 0.35 }} priority />
        </div>
        <div className={`${WRAP} relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center pt-14 lg:pt-20 pb-16 lg:pb-24`}>
          <FadeUp>
            <nav aria-label="Breadcrumb" className="text-[14px] text-[#555555]">
              <Link href="/" className="hover:text-[#06811d] transition-colors">{t("crumbHome")}</Link>
              <span className="mx-2 text-[#b5b5b5]">/</span>
              <span>{t("crumbWhy")}</span>
              <span className="mx-2 text-[#b5b5b5]">/</span>
              <span className="text-[#001011] font-medium">{t("crumbCurrent")}</span>
            </nav>
            <h1 className="mt-6 text-[44px] sm:text-[58px] lg:text-[68px] leading-[1.04] font-normal text-[#001011]">
              {t("heroTitleA")} <strong className="font-bold text-[#06811d]">{t("heroTitleB")}</strong>
              <br />
              <strong className="font-bold">{t("heroTitleC")}</strong>
            </h1>
            <p className="mt-6 max-w-[540px] text-[17px] lg:text-[20px] leading-[1.6] text-[#333333]">{t("heroSubtitle")}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/sign-up" className={PILL}>
                {t("heroCta")} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="#how-it-works" className={TEXT_LINK}>{t("heroSecondary")}</Link>
            </div>
          </FadeUp>

          <SlideIn dir="right" className="relative">
            <div className="relative aspect-[4/3.4] rounded-[28px] overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,16,17,0.45)]">
              <Image src="/images/business-hero.jpg" alt={t("heroImageAlt")} fill className="object-cover" sizes="(min-width:1024px) 560px, 100vw" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001011]/30 via-transparent to-transparent" />
            </div>
            {/* floating Leader card — the current top Leader */}
            {top && (
              <div className="hidden sm:flex absolute -left-6 top-10 items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-lg border border-[#e5e5e5]">
                <Avatar trader={top} size={40} />
                <span>
                  <span className="block text-[13px] font-semibold text-[#001011] max-w-[150px] truncate">{top.name}</span>
                  <span className="block text-[12px] font-bold text-[#06811d]">{top.profit} <span className="font-normal text-[#777777]">{t("heroChipReturn")}</span></span>
                </span>
              </div>
            )}
            <div className="hidden sm:flex absolute -right-4 top-1/2 items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-lg border border-[#e5e5e5]">
              <span className="w-9 h-9 rounded-xl bg-[#001011] text-white flex items-center justify-center"><Zap className="w-5 h-5" /></span>
              <span className="text-[13px] font-semibold text-[#001011]">{t("heroChip2")}</span>
            </div>
            <div className="hidden sm:flex absolute left-8 -bottom-5 items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-lg border border-[#e5e5e5]">
              <span className="w-9 h-9 rounded-xl bg-[#fbd96b] text-[#001011] flex items-center justify-center"><PauseCircle className="w-5 h-5" /></span>
              <span className="text-[13px] font-semibold text-[#001011]">{t("heroChip3")}</span>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* ── 2. What is CopyTrader ──────────────────────────── */}
      <section className="w-full bg-[#eaf5f0] border-y border-[#cfe8dd]">
        <div className={`${WRAP} py-16 lg:py-24 text-center`}>
          <FadeUp>
            <Heading light={t("whatTitleA")} bold={t("whatTitleB")} />
            <p className={`${BODY} mt-6 max-w-[920px] mx-auto`}>{t("whatBody")}</p>
          </FadeUp>
        </div>
      </section>

      {/* ── 3. How it works ─────────────────────────────────── */}
      <section id="how-it-works" className="w-full bg-white scroll-mt-24">
        <div className={`${WRAP} py-16 lg:py-24`}>
          <FadeUp className="text-center">
            <Heading light={t("howTitleA")} bold={t("howTitleB")} />
            <p className={`${BODY} mt-4`}>{t("howSub")}</p>
          </FadeUp>
          <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {STEPS.map(({ Icon, title, body }, i) => (
              <StaggerItem key={title} className="h-full">
                <div className="h-full rounded-[22px] border border-[#e5e5e5] bg-white p-7 lg:p-8 shadow-[0_10px_30px_-22px_rgba(0,16,17,0.35)]">
                  <div className="flex items-center justify-between">
                    <span className="w-12 h-12 rounded-2xl bg-[#eaf5f0] text-[#06811d] flex items-center justify-center"><Icon className="w-6 h-6" /></span>
                    <span className="text-[40px] font-bold leading-none text-[#eef3f1]">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-[20px] lg:text-[22px] font-bold text-[#001011]">{title}</h3>
                  <p className="mt-3 text-[14.5px] lg:text-[15px] leading-[1.75] text-[#555555]">{body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── 4. Find the right Leaders (image left) ─────────── */}
      <section className="w-full bg-[#f6f9f7]">
        <div className={`${WRAP} py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center`}>
          <SlideIn dir="left" className="relative px-4 sm:px-8 pb-8">
            <div className="relative aspect-[16/11] rounded-[24px] overflow-hidden">
              <Image src="/images/stock-work.jpg" alt={t("findImageAlt")} fill className="object-cover" sizes="(min-width:1024px) 540px, 100vw" />
            </div>
            {/* live stats card for the top Leader */}
            {top && (
              <div className="absolute right-0 -bottom-2 w-[250px] rounded-2xl bg-white border border-[#e5e5e5] p-4 shadow-[0_24px_50px_-24px_rgba(0,16,17,0.5)]">
                <div className="flex items-center gap-3">
                  <Avatar trader={top} size={40} />
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold text-[#001011] truncate">{top.name}</p>
                    <p className="text-[11px] text-[#777777] truncate">{titleCase(top.market_category || "")}</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] text-[#777777]">
                  <div className="rounded-lg bg-[#f4f8f6] px-2.5 py-2">{t("statReturn")}<p className="text-[15px] font-bold text-[#06811d]">{top.profit}</p></div>
                  <div className="rounded-lg bg-[#f4f8f6] px-2.5 py-2">{t("statWinRate")}<p className="text-[15px] font-bold text-[#001011]">{top.win_rate != null ? `${Math.round(top.win_rate)}%` : "—"}</p></div>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-[#777777]">
                  {t("statRisk")} <RiskBars level={RISK_LEVEL[top.risk] ?? 4} />
                </div>
              </div>
            )}
          </SlideIn>
          <FadeUp>
            <Heading light={t("findTitleA")} bold={t("findTitleB")} />
            <p className={`${BODY} mt-5`}>{t("findBody")}</p>
            <ul className="mt-6 space-y-3">
              {FIND_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] lg:text-[16px] text-[#333333]">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#06811d]" /> {p}
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </section>

      {/* ── 5. You're in control (image right) ─────────────── */}
      <section className="w-full bg-white">
        <div className={`${WRAP} py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
          <FadeUp className="order-2 lg:order-1">
            <Heading light={t("controlTitleA")} bold={t("controlTitleB")} />
            <p className={`${BODY} mt-5`}>{t("controlBody")}</p>
            <ul className="mt-6 space-y-3">
              {CONTROL_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] lg:text-[16px] text-[#333333]">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#06811d]" /> {p}
                </li>
              ))}
            </ul>
          </FadeUp>
          <SlideIn dir="right" className="order-1 lg:order-2">
            <div className="relative aspect-[16/11] rounded-[24px] overflow-hidden bg-[#e9ece9]">
              <Image src="/images/happy-business.jpg" alt={t("controlImageAlt")} fill className="object-cover" sizes="(min-width:1024px) 540px, 100vw" />
            </div>
          </SlideIn>
        </div>
      </section>

      {/* ── 6. Popular Leaders (live from the backend) ─────── */}
      {LEADERS.length > 0 && (
      <section className="w-full bg-[#eaf5f0] border-y border-[#cfe8dd]">
        <div className={`${WRAP} py-16 lg:py-24`}>
          <FadeUp className="text-center">
            <Heading light={t("leadersTitleA")} bold={t("leadersTitleB")} />
            <p className={`${BODY} mt-4 max-w-[760px] mx-auto`}>{t("leadersSub")}</p>
          </FadeUp>
          <Stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LEADERS.map((l) => (
              <StaggerItem key={l.id} className="h-full">
                <div className="h-full rounded-[20px] bg-white border border-[#dfeee7] p-6 flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full ring-2 ring-[#eaf5f0]"><Avatar trader={l} size={48} /></span>
                    <div className="min-w-0">
                      <p className="text-[16px] font-bold text-[#001011] truncate">{l.name}</p>
                      <p className="text-[12px] text-[#777777] truncate">{titleCase(l.market_category || "")}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#888888]">{t("statReturn")}</p>
                      <p className={`mt-1 text-[24px] font-bold tabular-nums flex items-center gap-1 ${Number(l.roi) >= 0 ? "text-[#06811d]" : "text-[#d9534f]"}`}>
                        <TrendingUp className="w-5 h-5 shrink-0" /> {l.profit}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#888888]">{t("statRisk")}</p>
                      <div className="mt-2 flex justify-end"><RiskBars level={RISK_LEVEL[l.risk] ?? 4} /></div>
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-2 text-[12px] text-[#666666] flex-1 content-start">
                    <span><span className="font-semibold text-[#001011]">{fmt.format(l.copiers)}</span> {t("investorsLabel")}</span>
                    {l.win_rate != null && (
                      <span className="text-right"><span className="font-semibold text-[#001011]">{Math.round(l.win_rate)}%</span> {t("winRateLabel")}</span>
                    )}
                  </div>
                  <Link href="/sign-up" className="mt-5 inline-flex items-center justify-center gap-2 h-[42px] rounded-full border border-[#001011] text-[13px] font-bold text-[#001011] hover:bg-[#001011] hover:text-white transition-colors">
                    {t("leaderCta")} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-8 text-center text-[13px] text-[#777777]">{t("leadersDisclaimer")}</p>
        </div>
      </section>
      )}

      {/* ── 7. Why CopyTrader (2×2 icon features) ──────────── */}
      <section className="w-full bg-white">
        <div className={`${WRAP} py-16 lg:py-24`}>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
            {FEATURES.map(({ Icon, bg, fg, title, body }) => (
              <StaggerItem key={title} className="text-center max-w-[460px] mx-auto">
                <span className="mx-auto w-[104px] h-[104px] rounded-full flex items-center justify-center" style={{ backgroundColor: bg, color: fg }}>
                  <Icon className="w-11 h-11" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 text-[24px] lg:text-[28px] font-semibold text-[#001011]">{title}</h3>
                <p className="mt-3 text-[15px] lg:text-[16px] leading-[1.8] text-[#555555]">{body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── 8. Become a Leader cross-link ───────────────────── */}
      <section className="w-full bg-[#f6f9f7] border-t border-[#e5e5e5]">
        <div className={`${WRAP} py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
          <SlideIn dir="left">
            <div className="relative aspect-[16/11] rounded-[24px] overflow-hidden bg-[#e9ece9]">
              <Image src="/images/pro_woman_1.jpg" alt={t("proImageAlt")} fill className="object-cover object-[center_30%]" sizes="(min-width:1024px) 540px, 100vw" />
            </div>
          </SlideIn>
          <FadeUp>
            <Heading light={t("proTitleA")} bold={t("proTitleB")} />
            <p className={`${BODY} mt-5`}>
              {t("proBody")} <Link href="/pro-investor" className={TEXT_LINK}>{t("proLink")}</Link>
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── 9. FAQ ──────────────────────────────────────────── */}
      <section className="w-full bg-white">
        <div className="max-w-[880px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <FadeUp className="text-center mb-10 lg:mb-12">
            <Heading light={t("faqTitleA")} bold={t("faqTitleB")} />
          </FadeUp>
          <WhyFAQ items={FAQ} />
          <p className="mt-8 text-center text-[12.5px] leading-[1.7] text-[#777777]">{t("riskNote")}</p>
        </div>
      </section>

      {/* ── 10. Start copying ───────────────────────────────── */}
      <section className="w-full bg-[#001011] text-white">
        <div className={`${WRAP} py-16 lg:py-24 text-center`}>
          <FadeUp>
            <h2 className="text-[30px] sm:text-[38px] lg:text-[46px] leading-[1.1] font-normal">
              {t("startTitleA")} <strong className="font-bold text-[#5fd17a]">{t("startTitleB")}</strong>
            </h2>
            <p className="mt-4 text-[15px] lg:text-[17px] text-white/75">{t("startSub")}</p>
          </FadeUp>
          <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {START.map((s, i) => (
              <StaggerItem key={s} className="flex flex-col items-center">
                <span className="w-12 h-12 rounded-full border border-white/25 flex items-center justify-center text-[16px] font-bold text-[#5fd17a]">
                  {i + 1}
                </span>
                <p className="mt-4 max-w-[280px] text-[16px] lg:text-[18px] leading-[1.6] text-white/90">{s}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <FadeUp className="mt-12">
            <Link href="/sign-up" className={PILL}>
              {t("startCta")} <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </>
  );
}
