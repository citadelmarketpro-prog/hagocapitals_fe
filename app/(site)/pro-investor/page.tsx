import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pro Investor",
  description:
    "The HagosCapital Pro Investor program rewards skilled Leaders. Get copied, climb four reward tiers and earn monthly payouts based on the assets copying you.",
  openGraph: {
    title: "Pro Investor | HagosCapital",
    description:
      "Get copied, climb four reward tiers and earn monthly payouts based on the assets copying you.",
    url: "https://hagoscapital.com/pro-investor",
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
    title: "Pro Investor | HagosCapital",
    description:
      "Get copied, climb four reward tiers and earn monthly payouts based on the assets copying you.",
    images: ["/opengraph-image.png"],
  },
};

import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Award, BadgeCheck, CalendarCheck, CheckCircle2, Crown, Gem, Headset, LineChart, Megaphone, Star, Wallet } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FadeUp, SlideIn, Stagger, StaggerItem } from "@/components/ScrollReveal";
import WhyFAQ from "@/components/why/WhyFAQ";
import PayoutEstimator from "@/components/why/PayoutEstimator";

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

/* Tier thresholds (copied assets, USD) and annual payout rates (% of copied assets, paid monthly) */
const TIER_RULES = [
  { min: 10_000,    rate: 0.25, Icon: Star,  accent: "#06811d", tint: "#eaf5f0" },
  { min: 50_000,    rate: 0.5,  Icon: Award, accent: "#06811d", tint: "#eaf5f0" },
  { min: 250_000,   rate: 1,    Icon: Gem,   accent: "#001011", tint: "#fbd96b" },
  { min: 1_000_000, rate: 1.5,  Icon: Crown, accent: "#5fd17a", tint: "rgba(95,209,122,0.14)" },
];

export default async function ProInvestorPage() {
  const t = await getTranslations("proInvestorPage");

  const TIERS = TIER_RULES.map((r, i) => ({
    ...r,
    name: t(`tier${i + 1}Name`),
    req: t(`tier${i + 1}Req`),
    perks: [t(`tier${i + 1}Perk1`), t(`tier${i + 1}Perk2`)],
  }));

  const REQUIREMENTS = [1, 2, 3, 4, 5, 6].map((n) => t(`req${n}`));

  const BENEFITS = [
    { Icon: Wallet,    bg: "#eaf5f0", fg: "#06811d", title: t("ben1Title"), body: t("ben1Body") },
    { Icon: Megaphone, bg: "#001011", fg: "#ffffff", title: t("ben2Title"), body: t("ben2Body") },
    { Icon: Headset,   bg: "#fbd96b", fg: "#001011", title: t("ben3Title"), body: t("ben3Body") },
    { Icon: LineChart, bg: "#06811d", fg: "#ffffff", title: t("ben4Title"), body: t("ben4Body") },
  ];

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
              <Link href="#tiers" className={TEXT_LINK}>{t("heroSecondary")}</Link>
            </div>
          </FadeUp>

          <SlideIn dir="right" className="relative">
            <div className="relative aspect-[4/3.4] rounded-[28px] overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,16,17,0.45)]">
              <Image src="/images/business-1.jpg" alt={t("heroImageAlt")} fill className="object-cover" sizes="(min-width:1024px) 560px, 100vw" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001011]/30 via-transparent to-transparent" />
            </div>
            <div className="hidden sm:flex absolute -left-6 top-10 items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-lg border border-[#e5e5e5]">
              <span className="w-9 h-9 rounded-xl bg-[#eaf5f0] text-[#06811d] flex items-center justify-center"><CalendarCheck className="w-5 h-5" /></span>
              <span className="text-[13px] font-semibold text-[#001011]">{t("heroChip1")}</span>
            </div>
            <div className="hidden sm:flex absolute -right-4 top-1/2 items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-lg border border-[#e5e5e5]">
              <span className="w-9 h-9 rounded-xl bg-[#001011] text-[#5fd17a] flex items-center justify-center"><Crown className="w-5 h-5" /></span>
              <span className="text-[13px] font-semibold text-[#001011]">{t("heroChip2")}</span>
            </div>
            <div className="hidden sm:flex absolute left-8 -bottom-5 items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-lg border border-[#e5e5e5]">
              <span className="w-9 h-9 rounded-xl bg-[#fbd96b] text-[#001011] flex items-center justify-center"><BadgeCheck className="w-5 h-5" /></span>
              <span className="text-[13px] font-semibold text-[#001011]">{t("heroChip3")}</span>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* ── 2. What is Pro Investor ─────────────────────────── */}
      <section className="w-full bg-[#eaf5f0] border-y border-[#cfe8dd]">
        <div className={`${WRAP} py-16 lg:py-24 text-center`}>
          <FadeUp>
            <Heading light={t("whatTitleA")} bold={t("whatTitleB")} />
            <p className={`${BODY} mt-6 max-w-[920px] mx-auto`}>{t("whatBody")}</p>
          </FadeUp>
        </div>
      </section>

      {/* ── 3. Tiers ────────────────────────────────────────── */}
      <section id="tiers" className="w-full bg-white scroll-mt-24">
        <div className={`${WRAP} py-16 lg:py-24`}>
          <FadeUp className="text-center">
            <Heading light={t("tiersTitleA")} bold={t("tiersTitleB")} />
            <p className={`${BODY} mt-4 max-w-[760px] mx-auto`}>{t("tiersSub")}</p>
          </FadeUp>
          <Stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TIERS.map(({ name, req, perks, rate, Icon, accent, tint }, i) => {
              const top = i === TIERS.length - 1;
              return (
                <StaggerItem key={name} className="h-full">
                  <div className={`h-full rounded-[22px] p-6 lg:p-7 flex flex-col border ${top ? "bg-[#001011] border-[#001011] text-white" : "bg-white border-[#e5e5e5]"}`}>
                    <div className="flex items-center justify-between">
                      <span className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: tint, color: accent }}>
                        <Icon className="w-6 h-6" />
                      </span>
                      <span className={`text-[12px] font-semibold uppercase tracking-[0.12em] ${top ? "text-white/50" : "text-[#999999]"}`}>
                        {t("tierLabel")} {i + 1}
                      </span>
                    </div>
                    <h3 className={`mt-6 text-[22px] font-bold ${top ? "text-white" : "text-[#001011]"}`}>{name}</h3>
                    <p className={`mt-1 text-[13.5px] ${top ? "text-white/70" : "text-[#666666]"}`}>{req}</p>
                    <p className={`mt-5 text-[38px] font-bold leading-none tabular-nums ${top ? "text-[#5fd17a]" : "text-[#06811d]"}`}>
                      {rate}%
                    </p>
                    <p className={`mt-1 text-[12.5px] ${top ? "text-white/60" : "text-[#777777]"}`}>{t("tierRateNote")}</p>
                    {/* progress bar shows how far up the ladder this tier sits */}
                    <div className={`mt-5 h-1.5 rounded-full overflow-hidden ${top ? "bg-white/15" : "bg-[#eef3f1]"}`}>
                      <div className={`h-full rounded-full ${top ? "bg-[#5fd17a]" : "bg-[#06811d]"}`} style={{ width: `${(i + 1) * 25}%` }} />
                    </div>
                    <ul className="mt-5 space-y-2.5 flex-1">
                      {perks.map((p) => (
                        <li key={p} className={`flex items-start gap-2 text-[14px] leading-[1.6] ${top ? "text-white/85" : "text-[#444444]"}`}>
                          <CheckCircle2 className={`w-4 h-4 mt-1 shrink-0 ${top ? "text-[#5fd17a]" : "text-[#06811d]"}`} /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
          <p className="mt-8 text-center text-[13px] text-[#777777]">{t("tiersDisclaimer")}</p>
        </div>
      </section>

      {/* ── 4. Payout estimator ─────────────────────────────── */}
      <section className="w-full bg-[#f6f9f7]">
        <div className={`${WRAP} py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
          <FadeUp>
            <Heading light={t("estTitleA")} bold={t("estTitleB")} />
            <p className={`${BODY} mt-5`}>{t("estBody")}</p>
          </FadeUp>
          <SlideIn dir="right">
            <PayoutEstimator
              tiers={TIERS.map(({ name, min, rate }) => ({ name, min, rate }))}
              labels={{
                assetsLabel: t("estAssets"),
                tierLabel: t("estTier"),
                monthlyLabel: t("estMonthly"),
                yearlyLabel: t("estYearly"),
                belowTier: t("estBelow"),
                perYear: t("estPerYear"),
                note: t("estNote"),
              }}
            />
          </SlideIn>
        </div>
      </section>

      {/* ── 5. Requirements (image left) ────────────────────── */}
      <section className="w-full bg-white">
        <div className={`${WRAP} py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
          <SlideIn dir="left">
            <div className="relative aspect-[16/11] rounded-[24px] overflow-hidden bg-[#e9ece9]">
              <Image src="/images/connection.jpg" alt={t("reqImageAlt")} fill className="object-cover" sizes="(min-width:1024px) 540px, 100vw" />
            </div>
          </SlideIn>
          <FadeUp>
            <Heading light={t("reqTitleA")} bold={t("reqTitleB")} />
            <p className={`${BODY} mt-5`}>{t("reqBody")}</p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {REQUIREMENTS.map((r) => (
                <li key={r} className="flex items-start gap-3 text-[15px] text-[#333333]">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#06811d]" /> {r}
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </section>

      {/* ── 6. Benefits (2×2 icon features) ─────────────────── */}
      <section className="w-full bg-[#eaf5f0] border-y border-[#cfe8dd]">
        <div className={`${WRAP} py-16 lg:py-24`}>
          <FadeUp className="text-center mb-14">
            <Heading light={t("benTitleA")} bold={t("benTitleB")} />
          </FadeUp>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
            {BENEFITS.map(({ Icon, bg, fg, title, body }) => (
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

      {/* ── 7. Leader program cross-link (image right) ──────── */}
      <section className="w-full bg-white">
        <div className={`${WRAP} py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
          <FadeUp className="order-2 lg:order-1">
            <Heading light={t("leaderTitleA")} bold={t("leaderTitleB")} />
            <p className={`${BODY} mt-5`}>
              {t("leaderBody")}{" "}
              <Link href="/leader" className={TEXT_LINK}>{t("leaderLink")}</Link>
              {t("leaderBodyMid")}{" "}
              <Link href="/leader-guide" className={TEXT_LINK}>{t("leaderGuideLink")}</Link>
            </p>
          </FadeUp>
          <SlideIn dir="right" className="order-1 lg:order-2">
            <div className="relative aspect-[16/11] rounded-[24px] overflow-hidden bg-[#e9ece9]">
              <Image src="/images/stock-proper.jpg" alt={t("leaderImageAlt")} fill className="object-cover" sizes="(min-width:1024px) 540px, 100vw" />
            </div>
          </SlideIn>
        </div>
      </section>

      {/* ── 8. FAQ ──────────────────────────────────────────── */}
      <section className="w-full bg-[#f6f9f7] border-t border-[#e5e5e5]">
        <div className="max-w-[880px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <FadeUp className="text-center mb-10 lg:mb-12">
            <Heading light={t("faqTitleA")} bold={t("faqTitleB")} />
          </FadeUp>
          <WhyFAQ items={FAQ} />
        </div>
      </section>

      {/* ── 9. Start ────────────────────────────────────────── */}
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
