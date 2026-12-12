import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smart Portfolio",
  description:
    "Ready-made, diversified Smart Portfolios from HagosCapital. Invest long-term in curated themes, Core portfolios and target-date strategies built from top Leaders and asset classes.",
  openGraph: {
    title: "Smart Portfolio | HagosCapital",
    description:
      "Ready-made, diversified Smart Portfolios. Invest long-term in curated themes, Core portfolios and target-date strategies.",
    url: "https://hagoscapital.com/smart-portfolio",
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
    title: "Smart Portfolio | HagosCapital",
    description:
      "Ready-made, diversified Smart Portfolios. Invest long-term in curated themes, Core portfolios and target-date strategies.",
    images: ["/opengraph-image.png"],
  },
};

import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Clock3, HandCoins, Lightbulb, Network, Sparkles, ShieldCheck, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FadeUp, SlideIn, Stagger, StaggerItem } from "@/components/ScrollReveal";
import CorePicker from "@/components/smart-portfolio/CorePicker";
import FloatingTiles from "@/components/smart-portfolio/FloatingTiles";

/* Shared bits of the site's style system */
const WRAP = "max-w-[1180px] mx-auto px-6 lg:px-10";
const H2 = "text-[30px] sm:text-[38px] lg:text-[46px] leading-[1.1] font-normal text-[#001011]";
const BODY = "text-[15px] lg:text-[17px] leading-[1.8] text-[#444444]";
const PILL = "btn-fx btn-fx-primary inline-flex items-center gap-2 h-[52px] px-9 rounded-full text-[15px] font-bold";
const TEXT_LINK = "font-semibold text-[#06811d] underline decoration-[#06811d]/40 underline-offset-4 hover:decoration-[#06811d] transition-colors";

function Heading({ light, bold, as: Tag = "h2", className = "" }: { light: string; bold: string; as?: "h1" | "h2"; className?: string }) {
  return (
    <Tag className={`${H2} ${className}`}>
      {light} <strong className="font-bold">{bold}</strong>
    </Tag>
  );
}

export default async function SmartPortfolioPage() {
  const t = await getTranslations("smartPortfolioPage");

  const CORE = [
    { name: t("core1Name"), tagline: t("core1Tag"), allocation: [90, 5, 5, 0] },
    { name: t("core2Name"), tagline: t("core2Tag"), allocation: [75, 15, 7, 3] },
    { name: t("core3Name"), tagline: t("core3Tag"), allocation: [55, 35, 7, 3] },
    { name: t("core4Name"), tagline: t("core4Tag"), allocation: [35, 55, 5, 5] },
    { name: t("core5Name"), tagline: t("core5Tag"), allocation: [20, 65, 5, 10] },
  ];

  const CARDS = [
    { img: "/images/stock-proper.jpg", title: t("card1Title"), body: t("card1Body"), links: [t("card1Link1"), t("card1Link2"), t("card1Link3")] },
    { img: "/images/stock-work.jpg", title: t("card2Title"), body: t("card2Body"), links: [t("card2Link1"), t("card2Link2"), t("card2Link3")] },
    { img: "/images/business-1.jpg", title: t("card3Title"), body: t("card3Body"), links: [t("card3Link1"), t("card3Link2"), t("card3Link3")] },
  ];

  const FEATURES = [
    { Icon: Network,    bg: "#eaf5f0", fg: "#06811d", title: t("feat1Title"), body: t("feat1Body") },
    { Icon: Clock3,     bg: "#001011", fg: "#ffffff", title: t("feat2Title"), body: t("feat2Body") },
    { Icon: Lightbulb,  bg: "#fbd96b", fg: "#001011", title: t("feat3Title"), body: t("feat3Body") },
    { Icon: HandCoins,  bg: "#06811d", fg: "#ffffff", title: t("feat4Title"), body: t("feat4Body") },
  ];

  const PICKS = [
    { name: t("pick1Name"), theme: t("pick1Theme"), body: t("pick1Body"), risk: t("riskHigh"), level: 3 },
    { name: t("pick2Name"), theme: t("pick2Theme"), body: t("pick2Body"), risk: t("riskHigh"), level: 3 },
    { name: t("pick3Name"), theme: t("pick3Theme"), body: t("pick3Body"), risk: t("riskMedium"), level: 2 },
    { name: t("pick4Name"), theme: t("pick4Theme"), body: t("pick4Body"), risk: t("riskLow"), level: 1 },
  ];

  const YEARS = ["2030", "2035", "2040", "2045", "2050"];
  const STEPS = [t("step1"), t("step2"), t("step3")];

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
              <span>{t("crumbInvesting")}</span>
              <span className="mx-2 text-[#b5b5b5]">/</span>
              <span className="text-[#001011] font-medium">{t("crumbCurrent")}</span>
            </nav>
            <h1 className="mt-6 text-[44px] sm:text-[58px] lg:text-[68px] leading-[1.04] font-normal text-[#001011]">
              {t("heroTitleA")} <strong className="font-bold text-[#06811d]">{t("heroTitleB")}</strong>
              <br />
              <strong className="font-bold">{t("heroTitleC")}</strong>
            </h1>
            <p className="mt-6 max-w-[540px] text-[17px] lg:text-[20px] leading-[1.6] text-[#333333]">{t("heroSubtitle")}</p>
            <div className="mt-9">
              <Link href="/sign-up" className={PILL}>
                {t("heroCta")} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeUp>

          <SlideIn dir="right" className="relative">
            <div className="relative aspect-[4/3.4] rounded-[28px] overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,16,17,0.45)]">
              <Image src="/images/business-2.jpg" alt={t("heroImageAlt")} fill className="object-cover" sizes="(min-width:1024px) 560px, 100vw" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001011]/30 via-transparent to-transparent" />
            </div>
            {/* floating portfolio chips */}
            <div className="hidden sm:flex absolute -left-6 top-10 items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-lg border border-[#e5e5e5]">
              <span className="w-9 h-9 rounded-xl bg-[#eaf5f0] text-[#06811d] flex items-center justify-center"><TrendingUp className="w-5 h-5" /></span>
              <span className="text-[13px] font-semibold text-[#001011]">{t("heroChip1")}</span>
            </div>
            <div className="hidden sm:flex absolute -right-4 top-1/2 items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-lg border border-[#e5e5e5]">
              <span className="w-9 h-9 rounded-xl bg-[#001011] text-white flex items-center justify-center"><Sparkles className="w-5 h-5" /></span>
              <span className="text-[13px] font-semibold text-[#001011]">{t("heroChip2")}</span>
            </div>
            <div className="hidden sm:flex absolute left-8 -bottom-5 items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-lg border border-[#e5e5e5]">
              <span className="w-9 h-9 rounded-xl bg-[#fbd96b] text-[#001011] flex items-center justify-center"><ShieldCheck className="w-5 h-5" /></span>
              <span className="text-[13px] font-semibold text-[#001011]">{t("heroChip3")}</span>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* ── 2. What are Smart Portfolios ───────────────────── */}
      <section className="w-full bg-[#eaf5f0] border-y border-[#cfe8dd]">
        <div className={`${WRAP} py-16 lg:py-24 text-center`}>
          <FadeUp>
            <Heading light={t("whatTitleA")} bold={t("whatTitleB")} />
            <p className={`${BODY} mt-6 max-w-[920px] mx-auto`}>{t("whatBody")}</p>
          </FadeUp>
        </div>
      </section>

      {/* ── 3. Smart Future (target-date) ──────────────────── */}
      <section className="w-full bg-white">
        <div className={`${WRAP} py-16 lg:py-24 text-center`}>
          <FadeUp>
            <Heading light={t("futureTitleA")} bold={t("futureTitleB")} />
            <p className={`${BODY} mt-6 max-w-[920px] mx-auto`}>
              {t("futureBody")} <strong className="font-semibold text-[#001011]">{t("futureBodyBold")}</strong>
            </p>
          </FadeUp>
          <Stagger className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
            {YEARS.map((y, i) => (
              <StaggerItem key={y}>
                <div className="w-[118px] sm:w-[132px] rounded-2xl border border-[#e5e5e5] bg-white px-4 py-4 text-left shadow-[0_10px_30px_-20px_rgba(0,16,17,0.35)]">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#888888]">{t("futureYearLabel")}</p>
                  <p className="mt-1 text-[26px] font-bold text-[#001011] tabular-nums">{y}</p>
                  <div className="mt-3 h-1.5 rounded-full bg-[#eef3f1] overflow-hidden">
                    {/* equity share shrinks as the target year nears */}
                    <div className="h-full rounded-full bg-[#06811d]" style={{ width: `${40 + i * 12}%` }} />
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-10 max-w-[760px] mx-auto text-[12.5px] leading-[1.7] text-[#777777]">{t("futureDisclaimer")}</p>
        </div>
      </section>

      {/* ── 4. New: Adaptive Portfolios (image left) ───────── */}
      <section className="w-full bg-[#f6f9f7]">
        <div className={`${WRAP} py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
          <SlideIn dir="left">
            <div className="relative aspect-[16/11] rounded-[24px] overflow-hidden">
              <Image src="/images/stock-image-1.jpg" alt={t("alphaImageAlt")} fill className="object-cover" sizes="(min-width:1024px) 540px, 100vw" />
            </div>
          </SlideIn>
          <FadeUp>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#06811d] text-white text-[11px] font-bold uppercase tracking-[0.14em] px-3 py-1">
              <Sparkles className="w-3.5 h-3.5" /> {t("alphaTag")}
            </span>
            <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[44px] font-bold leading-[1.1] text-[#001011]">{t("alphaTitle")}</h2>
            <p className={`${BODY} mt-5`}>{t("alphaBody")}</p>
          </FadeUp>
        </div>
      </section>

      {/* ── 5. Commodities (image right, floating tiles) ───── */}
      <section className="w-full bg-white">
        <div className={`${WRAP} py-16 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center`}>
          <FadeUp className="order-2 lg:order-1">
            <h2 className={H2}>
              {t("commTitleA")} <strong className="font-bold">{t("commTitleB")}</strong>
            </h2>
            <p className={`${BODY} mt-5`}>
              {t("commBody")}{" "}
              <Link href="/sign-up" className={TEXT_LINK}>{t("commLink")}</Link>{" "}
              {t("commBodyEnd")}
            </p>
          </FadeUp>
          <div className="order-1 lg:order-2 relative px-6 sm:px-10 py-8">
            <div className="relative aspect-[16/11] rounded-[22px] overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,16,17,0.5)]">
              <Image src="/images/love-stock.jpg" alt={t("commImageAlt")} fill className="object-cover" sizes="(min-width:1024px) 500px, 100vw" />
            </div>
            <FloatingTiles />
          </div>
        </div>
      </section>

      {/* ── 6. Invest for tomorrow, today (image left) ─────── */}
      <section className="w-full bg-[#f6f9f7]">
        <div className={`${WRAP} py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
          <SlideIn dir="left">
            <div className="relative aspect-[16/11] rounded-[24px] overflow-hidden bg-[#e9ece9]">
              <Image src="/images/pro_woman_1.jpg" alt={t("tomorrowImageAlt")} fill className="object-cover object-[center_30%]" sizes="(min-width:1024px) 540px, 100vw" />
            </div>
          </SlideIn>
          <FadeUp>
            <Heading light={t("tomorrowTitleA")} bold={t("tomorrowTitleB")} />
            <p className={`${BODY} mt-5`}>
              {t("tomorrowBody")} <Link href="/sign-up" className={TEXT_LINK}>{t("tomorrowLink")}</Link>
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── 7. Choose your core ─────────────────────────────── */}
      <section className="w-full bg-white">
        <div className={`${WRAP} py-16 lg:py-24`}>
          <FadeUp className="max-w-[640px] mb-10 lg:mb-12">
            <Heading light={t("coreTitleA")} bold={t("coreTitleB")} />
            <p className={`${BODY} mt-5`}>
              {t("coreBody")} <strong className="font-semibold text-[#001011]">{t("coreBodyBold")}</strong>
            </p>
          </FadeUp>
          <CorePicker
            items={CORE}
            allocationLabels={[t("allocEquities"), t("allocBonds"), t("allocCommodities"), t("allocCash")]}
            cardEyebrow={t("coreCardEyebrow")}
            cardNote={t("coreCardNote")}
          />
        </div>
      </section>

      {/* ── 8. One-of-a-kind portfolios ─────────────────────── */}
      <section className="w-full bg-[#eaf5f0] border-y border-[#cfe8dd]">
        <div className={`${WRAP} py-16 lg:py-24`}>
          <FadeUp className="text-center">
            <h2 className={H2}>
              <strong className="font-bold">{t("uniqueTitleA")}</strong> {t("uniqueTitleB")}
            </h2>
            <p className={`${BODY} mt-6 max-w-[920px] mx-auto`}>{t("uniqueBody")}</p>
          </FadeUp>
          <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {CARDS.map((c) => (
              <StaggerItem key={c.title} className="h-full">
                <article className="h-full rounded-[22px] bg-white border border-[#dfeee7] overflow-hidden flex flex-col transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(0,16,17,0.45)]">
                  <div className="relative aspect-[16/10]">
                    <Image src={c.img} alt="" fill className="object-cover" sizes="(min-width:768px) 360px, 100vw" />
                  </div>
                  <div className="p-6 lg:p-7 text-center flex flex-col flex-1">
                    <h3 className="text-[19px] font-bold text-[#001011]">{c.title}</h3>
                    <p className="mt-3 text-[14.5px] leading-[1.75] text-[#555555] flex-1">{c.body}</p>
                    <p className="mt-5 text-[14px] leading-[1.9] flex flex-wrap justify-center">
                      {c.links.map((l, i) => (
                        <span key={l} className="whitespace-nowrap">
                          {i > 0 && <span className="mx-1.5 text-[#b5b5b5]">|</span>}
                          <Link href="/sign-up" className={TEXT_LINK}>{l}</Link>
                        </span>
                      ))}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── 9. Why Smart Portfolios (2×2 icon features) ──────── */}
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

      {/* ── 10. Pick Smart ──────────────────────────────────── */}
      <section className="w-full bg-[#f6f9f7] border-t border-[#e5e5e5]">
        <div className={`${WRAP} py-16 lg:py-24`}>
          <FadeUp className="text-center">
            <Heading light={t("pickTitleA")} bold={t("pickTitleB")} />
            <p className={`${BODY} mt-4`}>{t("pickSub")}</p>
          </FadeUp>
          <Stagger className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PICKS.map((p) => (
              <StaggerItem key={p.name} className="h-full">
                <div className="h-full rounded-[20px] bg-white border border-[#e5e5e5] p-6 flex flex-col">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#06811d]">{p.theme}</p>
                  <h3 className="mt-2 text-[19px] font-bold text-[#001011]">{p.name}</h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-[#555555] flex-1">{p.body}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-[12px] text-[#777777]">{t("riskLabel")}: <span className="font-semibold text-[#001011]">{p.risk}</span></span>
                    <span className="flex gap-1" aria-hidden>
                      {[1, 2, 3].map((n) => (
                        <span key={n} className={`w-2 h-4 rounded-sm ${n <= p.level ? "bg-[#06811d]" : "bg-[#e3ebe7]"}`} />
                      ))}
                    </span>
                  </div>
                  <Link href="/sign-up" className="mt-5 inline-flex items-center justify-center gap-2 h-[42px] rounded-full border border-[#001011] text-[13px] font-bold text-[#001011] hover:bg-[#001011] hover:text-white transition-colors">
                    {t("pickCta")} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-8 text-center text-[13px] text-[#777777]">{t("pickDisclaimer")}</p>
        </div>
      </section>

      {/* ── 11. Dividend Reinvestment ───────────────────────── */}
      <section className="w-full bg-white">
        <div className={`${WRAP} py-16 lg:py-24 text-center`}>
          <FadeUp>
            <Heading light={t("dividendTitleA")} bold={t("dividendTitleB")} />
            <p className={`${BODY} mt-6 max-w-[920px] mx-auto`}>{t("dividendBody")}</p>
          </FadeUp>
        </div>
      </section>

      {/* ── 12. Start Investing Smart ───────────────────────── */}
      <section className="w-full bg-[#001011] text-white">
        <div className={`${WRAP} py-16 lg:py-24 text-center`}>
          <FadeUp>
            <h2 className="text-[30px] sm:text-[38px] lg:text-[46px] leading-[1.1] font-normal">
              {t("startTitleA")} <strong className="font-bold text-[#5fd17a]">{t("startTitleB")}</strong>
            </h2>
            <p className="mt-4 text-[15px] lg:text-[17px] text-white/75">{t("startSub")}</p>
          </FadeUp>
          <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {STEPS.map((s, i) => (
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
