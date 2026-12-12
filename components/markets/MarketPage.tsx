import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Check, Landmark, Users, ShieldCheck, Globe2, Headset } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FadeUp, Stagger, StaggerItem } from "@/components/ScrollReveal";
import ExpandCards from "./ExpandCards";
import FeatureCarousel from "./FeatureCarousel";
import MarketFAQ from "./MarketFAQ";
import type { Ticker } from "./MarketVisual";

export type Market = "stocks" | "crypto" | "etfs" | "indices" | "commodities" | "currencies";

interface MarketConfig {
  heroImg: string;
  slideImg: string;
  newImg: string;
  finalImg: string;
  icons: [string, string, string, string];
  slideHrefs: [string, string, string, string];
  phoneTabs: string[];
  tickers: Ticker[];
}

const CONFIG: Record<Market, MarketConfig> = {
  stocks: {
    heroImg: "/images/stock-image-1.jpg",
    slideImg: "/images/stock-proper.jpg",
    newImg: "/images/business-2.jpg",
    finalImg: "/images/stock-work.jpg",
    icons: ["swap", "users", "coins", "chart"],
    slideHrefs: ["/user-guide", "/leader", "/smart-portfolio", "/sign-up"],
    phoneTabs: ["Stocks", "ETFs", "Crypto", "Indices"],
    tickers: [
      { sym: "NVDA", name: "NVIDIA Corp.", price: "$131.24", change: "+2.81%" },
      { sym: "AAPL", name: "Apple Inc.", price: "$228.40", change: "+1.12%" },
      { sym: "MSFT", name: "Microsoft Corp.", price: "$441.06", change: "+0.64%" },
      { sym: "TSLA", name: "Tesla Inc.", price: "$248.50", change: "-1.37%" },
      { sym: "AMZN", name: "Amazon.com Inc.", price: "$197.12", change: "+0.92%" },
    ],
  },
  crypto: {
    heroImg: "/images/love-stock.jpg",
    slideImg: "/images/pro_woman_1.jpg",
    newImg: "/images/business-hero.jpg",
    finalImg: "/images/happy-business.jpg",
    icons: ["swap", "wallet", "layers", "users"],
    slideHrefs: ["/user-guide", "/sign-up", "/leader", "/sign-up"],
    phoneTabs: ["Crypto", "Stocks", "ETFs", "Commodities"],
    tickers: [
      { sym: "BTC", name: "Bitcoin", price: "$69,259", change: "+1.84%" },
      { sym: "ETH", name: "Ethereum", price: "$3,582", change: "+2.26%" },
      { sym: "SOL", name: "Solana", price: "$172.40", change: "+4.10%" },
      { sym: "XRP", name: "XRP", price: "$0.62", change: "-0.75%" },
      { sym: "ADA", name: "Cardano", price: "$0.48", change: "+1.05%" },
    ],
  },
  etfs: {
    heroImg: "/images/business-1.jpg",
    slideImg: "/images/happy-business.jpg",
    newImg: "/images/team/team_5.jpg",
    finalImg: "/images/stock-proper.jpg",
    icons: ["swap", "pie", "repeat", "users"],
    slideHrefs: ["/user-guide", "/smart-portfolio", "/leader", "/sign-up"],
    phoneTabs: ["ETFs", "Stocks", "Crypto", "Bonds"],
    tickers: [
      { sym: "SPY", name: "S&P 500 ETF", price: "$548.12", change: "+0.71%" },
      { sym: "QQQ", name: "Nasdaq 100 ETF", price: "$472.90", change: "+1.18%" },
      { sym: "VTI", name: "Total US Market ETF", price: "$271.35", change: "+0.66%" },
      { sym: "GLD", name: "Gold ETF", price: "$214.08", change: "-0.22%" },
      { sym: "BND", name: "Total Bond Market ETF", price: "$72.41", change: "+0.09%" },
    ],
  },
  indices: {
    heroImg: "/images/stock-work.jpg",
    slideImg: "/images/business-1.jpg",
    newImg: "/images/team/team_4.jpg",
    finalImg: "/images/stock-image-1.jpg",
    icons: ["swap", "globe", "shield", "users"],
    slideHrefs: ["/user-guide", "/leader", "/sign-up", "/sign-up"],
    phoneTabs: ["Indices", "Stocks", "Commodities", "Currencies"],
    tickers: [
      { sym: "US500", name: "S&P 500", price: "5,482.6", change: "+0.74%" },
      { sym: "NSDQ100", name: "Nasdaq 100", price: "19,701", change: "+1.12%" },
      { sym: "DJ30", name: "Dow Jones 30", price: "39,118", change: "+0.41%" },
      { sym: "UK100", name: "FTSE 100", price: "8,164.1", change: "-0.18%" },
      { sym: "GER40", name: "DAX 40", price: "18,235", change: "+0.36%" },
    ],
  },
  commodities: {
    heroImg: "/images/stock-proper.jpg",
    slideImg: "/images/love-stock.jpg",
    newImg: "/images/team/team_3.jpg",
    finalImg: "/images/business-1.jpg",
    icons: ["swap", "gem", "shield", "users"],
    slideHrefs: ["/user-guide", "/smart-portfolio", "/leader", "/sign-up"],
    phoneTabs: ["Commodities", "Indices", "Stocks", "Crypto"],
    tickers: [
      { sym: "GOLD", name: "Gold", price: "$2,331.40", change: "+0.62%" },
      { sym: "OIL", name: "Crude Oil WTI", price: "$81.54", change: "+1.38%" },
      { sym: "SILVER", name: "Silver", price: "$29.42", change: "+0.95%" },
      { sym: "NATGAS", name: "Natural Gas", price: "$2.60", change: "-2.14%" },
      { sym: "COPPER", name: "Copper", price: "$4.38", change: "+0.27%" },
    ],
  },
  currencies: {
    heroImg: "/images/business-2.jpg",
    slideImg: "/images/stock-work.jpg",
    newImg: "/images/pro_woman_1.jpg",
    finalImg: "/images/happy-business.jpg",
    icons: ["swap", "clock", "shield", "users"],
    slideHrefs: ["/user-guide", "/leader", "/sign-up", "/sign-up"],
    phoneTabs: ["Currencies", "Indices", "Commodities", "Crypto"],
    tickers: [
      { sym: "EUR/USD", name: "Euro / US Dollar", price: "1.0712", change: "+0.18%" },
      { sym: "GBP/USD", name: "Pound / US Dollar", price: "1.2648", change: "+0.22%" },
      { sym: "USD/JPY", name: "US Dollar / Yen", price: "160.84", change: "-0.31%" },
      { sym: "AUD/USD", name: "Aussie / US Dollar", price: "0.6661", change: "+0.09%" },
      { sym: "USD/CHF", name: "US Dollar / Franc", price: "0.8935", change: "-0.12%" },
    ],
  },
};

const WRAP = "max-w-[1240px] mx-auto px-6 lg:px-10";
const PILL = "btn-fx btn-fx-primary inline-flex items-center justify-center gap-2 h-[56px] px-9 rounded-full text-[16px] font-bold";
const OUTLINE = "btn-fx inline-flex items-center justify-center h-[56px] px-9 rounded-full border border-white/40 text-white text-[16px] font-semibold hover:border-[#5fd17a] hover:text-[#5fd17a]";
const H2 = "text-[34px] sm:text-[44px] lg:text-[56px] leading-[1.08] font-bold tracking-[-0.02em] text-white";
const Dot = () => <span className="text-[#5fd17a]">.</span>;

export default async function MarketPage({ market }: { market: Market }) {
  const tAll = await getTranslations("marketPages");
  const t = (k: string) => tAll(`${market}.${k}`);
  const c = (k: string) => tAll(`common.${k}`);
  const cfg = CONFIG[market];

  const TRUST = [
    { Icon: ShieldCheck, title: c("trust1Title"), sub: c("trust1Sub") },
    { Icon: Users,       title: c("trust2Title"), sub: c("trust2Sub") },
    { Icon: Globe2,      title: c("trust3Title"), sub: c("trust3Sub") },
    { Icon: Landmark,    title: c("trust4Title"), sub: c("trust4Sub") },
    { Icon: Headset,     title: c("trust5Title"), sub: c("trust5Sub") },
  ];

  const PRICES = [1, 2, 3, 4].map((n) => ({ label: t(`price${n}Label`), value: t(`price${n}Value`) }));

  const CARDS = [1, 2, 3, 4].map((n, k) => ({
    icon: cfg.icons[k],
    title: t(`why${n}Title`),
    points: [1, 2, 3, 4].map((p) => t(`why${n}Point${p}`)),
  }));

  const SLIDES = [1, 2, 3, 4].map((n, k) => ({
    eyebrow: t(`slide${n}Eyebrow`),
    title: t(`slide${n}Title`),
    body: t(`slide${n}Body`),
    cta: t(`slide${n}Cta`),
    href: cfg.slideHrefs[k],
    visual:
      k === 0 ? ({ kind: "academy" } as const)
      : k === 1 ? ({ kind: "image", src: cfg.slideImg, alt: t(`slide${n}Title`) } as const)
      : k === 2 ? ({ kind: "phone", title: c("phoneTitle"), tabs: cfg.phoneTabs, tickers: cfg.tickers } as const)
      : ({ kind: "chart", label: c("demoLabel"), value: "$68,229.77", change: "14,287.33 (28.93%)", available: c("demoAvailable"), invested: c("demoInvested") } as const),
  }));

  const FAQ = [1, 2, 3, 4].map((n) => ({
    label: t(`faqTab${n}`),
    items: [1, 2, 3].map((q) => ({ q: t(`faq${n}Q${q}`), a: t(`faq${n}A${q}`) })),
  }));

  return (
    <>
      <Navbar />

      <div className="bg-[#001011] text-white">
        {/* ── 1. Hero ─────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-y-0 right-0 w-full lg:w-[62%]">
            <Image src={cfg.heroImg} alt={t("heroImageAlt")} fill priority className="object-cover" sizes="(min-width:1024px) 62vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#001011] via-[#001011]/80 to-[#001011]/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#001011] via-transparent to-[#001011]/40" />
            <div className="absolute inset-0 lg:hidden bg-[#001011]/55" />
          </div>

          <div className={`${WRAP} relative pt-12 lg:pt-16 pb-20 lg:pb-28`}>
            <FadeUp>
              <nav aria-label="Breadcrumb" className="text-[14px] text-white/60">
                <Link href="/" className="hover:text-[#5fd17a] transition-colors">{c("crumbHome")}</Link>
                <span className="mx-2 text-white/30">/</span>
                <span>{c("crumbMarkets")}</span>
                <span className="mx-2 text-white/30">/</span>
                <span className="text-white font-medium">{t("crumb")}</span>
              </nav>
              <h1 className="mt-8 max-w-[820px] text-[46px] sm:text-[66px] lg:text-[88px] leading-[1] font-bold tracking-[-0.035em]">
                {t("heroTitleA")}
                <br />
                {t("heroTitleB")}<Dot />
              </h1>
              <p className="mt-8 max-w-[640px] text-[18px] lg:text-[22px] leading-[1.5] text-white/85">{t("heroSubtitle")}</p>
              <div className="mt-10">
                <Link href="/sign-up" className={PILL}>
                  {c("heroCta")} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <p className="mt-8 text-[14px] text-white/60">
                {c("termsPre")}{" "}
                <Link href="/terms" className="underline underline-offset-4 hover:text-white">{c("termsLink")}</Link>
                {" "}| {t("heroTerms")}
              </p>
            </FadeUp>
          </div>

          {/* trust strip */}
          <div className="relative border-y border-white/10 bg-white/[0.04] backdrop-blur-sm overflow-hidden" aria-label={c("trustLabel")}>
            <div className="flex w-max animate-marquee py-5">
              {[...TRUST, ...TRUST].map(({ Icon, title, sub }, k) => (
                <div key={k} className="flex items-center gap-3 px-10 border-r border-white/15 whitespace-nowrap" aria-hidden={k >= TRUST.length}>
                  <Icon className="w-6 h-6 text-[#5fd17a]" strokeWidth={1.6} />
                  <span className="text-[18px] font-bold text-white">{title}</span>
                  <span className="text-[18px] text-white/60">{sub}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 2. Pricing ──────────────────────────────────────── */}
        <section className="relative bg-[radial-gradient(ellipse_at_85%_100%,#0f3b28_0%,#001011_55%)]">
          <div className={`${WRAP} py-20 lg:py-28`}>
            <FadeUp>
              <h2 className={`${H2} text-center`}>{t("pricingTitle")}</h2>
            </FadeUp>
            <FadeUp className="mt-12">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[24px] border border-white/20 bg-gradient-to-br from-white/[0.12] via-white/[0.04] to-transparent px-8 lg:px-11 py-9 lg:py-12">
                <span className="text-[22px] lg:text-[30px] text-white/90">{t("pricingHeroLabel")}</span>
                <span className="text-[22px] lg:text-[30px] font-medium text-[#5fd17a]">{t("pricingHeroValue")}</span>
              </div>
            </FadeUp>
            <Stagger className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRICES.map((p) => (
                <StaggerItem key={p.label}>
                  <div className="h-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-[24px] border border-white/20 px-8 lg:px-11 py-7 lg:py-9">
                    <span className="text-[20px] lg:text-[26px] font-medium text-white">{p.label}</span>
                    <span className="text-[20px] lg:text-[26px] font-medium text-[#5fd17a] sm:text-right">{p.value}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            <FadeUp className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/sign-up" className={PILL}>{c("ctaStart")}</Link>
              <Link href="/user-guide" className={OUTLINE}>{c("ctaHow")}</Link>
            </FadeUp>
            <p className="mt-8 max-w-[860px] mx-auto text-center text-[13px] leading-[1.6] text-white/50">{t("pricingNote")}</p>
          </div>
        </section>

        {/* ── 3. Why ──────────────────────────────────────────── */}
        <section className="bg-[#0b1a1b]">
          <div className={`${WRAP} py-20 lg:py-28`}>
            <FadeUp className="text-center">
              <p className="text-[14px] font-semibold tracking-[0.14em] uppercase text-[#5fd17a]">{c("whyEyebrow")}</p>
              <h2 className={`${H2} mt-4 max-w-[980px] mx-auto`}>{t("whyTitle")}</h2>
              <p className="mt-5 text-[17px] lg:text-[20px] text-white/80">{t("whySub")}</p>
            </FadeUp>
            <div className="mt-14">
              <ExpandCards cards={CARDS} />
            </div>
          </div>
        </section>

        {/* ── 4. Put it to work (carousel) ───────────────────── */}
        <section className="bg-[#000a0b]">
          <div className={`${WRAP} py-20 lg:py-28`}>
            <FadeUp className="text-center">
              <h2 className={H2}>{t("workTitle")}</h2>
              <p className="mt-4 text-[17px] lg:text-[20px] text-white/75">{t("workSub")}</p>
            </FadeUp>
            <div className="mt-12">
              <FeatureCarousel slides={SLIDES} prevLabel={c("prev")} nextLabel={c("next")} />
            </div>
          </div>
        </section>

        {/* ── 5. New to …? ───────────────────────────────────── */}
        <section className="bg-[#000a0b] lg:px-10 lg:pb-10">
          <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 overflow-hidden lg:rounded-[28px]">
            <div className="relative min-h-[340px] lg:min-h-[640px]">
              <Image src={cfg.newImg} alt={t("newImageAlt")} fill className="object-cover object-top" sizes="(min-width:1024px) 50vw, 100vw" />
            </div>
            <div className="bg-[#13362a] px-8 sm:px-12 lg:px-20 py-14 lg:py-20 flex flex-col justify-center">
              <FadeUp>
                <p className="text-[14px] font-semibold tracking-[0.14em] uppercase text-[#5fd17a]">{t("newEyebrow")}</p>
                <h2 className="mt-5 text-[34px] sm:text-[44px] lg:text-[54px] leading-[1.08] font-bold tracking-[-0.02em]">
                  {t("newTitle")}<Dot />
                </h2>
                <p className="mt-5 text-[17px] lg:text-[19px] leading-[1.6] text-white/85">{t("newBody")}</p>
                <ul className="mt-6 space-y-3">
                  {[1, 2, 3].map((n) => (
                    <li key={n} className="flex items-start gap-3 text-[17px] lg:text-[19px] text-white/90">
                      <Check className="w-5 h-5 mt-1 shrink-0 text-[#5fd17a]" />
                      {t(`newPoint${n}`)}
                    </li>
                  ))}
                </ul>
                <Link href="/user-guide" className={`${PILL} mt-10`}>{t("newCta")}</Link>
                <p className="mt-6 text-[14px] text-white/60">
                  {c("demoPre")}{" "}
                  <Link href="/sign-up" className="underline underline-offset-4 hover:text-white">{c("demoLink")}</Link>
                  {c("demoPost")}
                </p>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* ── 6. FAQ ─────────────────────────────────────────── */}
        <section className="bg-[#001011]">
          <div className="max-w-[1000px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <FadeUp className="text-center">
              <p className="text-[14px] font-semibold tracking-[0.14em] uppercase text-[#5fd17a]">{c("faqEyebrow")}</p>
              <h2 className={`${H2} mt-4`}>{c("faqTitle")}</h2>
            </FadeUp>
            <div className="mt-12">
              <MarketFAQ tabs={FAQ} />
            </div>
          </div>
        </section>

        {/* ── 7. Final CTA ───────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <Image src={cfg.finalImg} alt="" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-[#001011]/55" />
          <div className="relative px-6 py-24 lg:py-40 flex justify-center">
            <FadeUp className="w-full max-w-[720px] rounded-[28px] border border-white/20 bg-[#001011]/75 backdrop-blur-md px-8 sm:px-14 py-12 text-center">
              <h2 className="text-[34px] sm:text-[44px] lg:text-[54px] leading-[1.08] font-bold tracking-[-0.02em]">
                {t("finalTitleA")}
                <br />
                {t("finalTitleB")}
              </h2>
              <Link href="/sign-up" className={`${PILL} mt-9 w-full`}>{c("ctaStart")}</Link>
            </FadeUp>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}
