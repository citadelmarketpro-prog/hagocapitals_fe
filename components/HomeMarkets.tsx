"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { m, AnimatePresence } from "framer-motion";
import {
  ArrowRight, Bell, Bitcoin, BarChart3, Coins, Layers, Menu, PieChart, Repeat, Search, ShieldCheck, Wallet,
  type LucideIcon,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────────
   "5,000 assets. One login." — tabbed home-page showcase.
   Each tab swaps the phone mock-up (featured asset + trending list)
   and the four illustrated feature cards underneath.
──────────────────────────────────────────────────────────────────── */

type TabKey = "stocks" | "etfs" | "crypto";

interface Asset { sym: string; name: string; price: string; change: string; color: string; glyph?: string; Icon?: LucideIcon }

/** A card illustration: a big line-art icon or a big outlined figure like "$10". */
type Art = { icon: LucideIcon } | { text: string };

const TABS: Record<TabKey, { href: string; featured: Asset; trending: Asset[]; art: [Art, Art, Art, Art] }> = {
  stocks: {
    href: "/markets/stocks",
    featured: { sym: "NVDA", name: "NVIDIA Corp.", price: "$131.24", change: "+$3.59 (+2.81%)", color: "#76b900", glyph: "N" },
    trending: [
      { sym: "AAPL", name: "Apple Inc.", price: "$228.40", change: "+$2.53 (+1.12%)", color: "#2b2b2b", glyph: "A" },
      { sym: "MSFT", name: "Microsoft Corp.", price: "$441.06", change: "+$2.80 (+0.64%)", color: "#0078d4", glyph: "M" },
      { sym: "TSLA", name: "Tesla Inc.", price: "$248.50", change: "-$3.45 (-1.37%)", color: "#cc0000", glyph: "T" },
    ],
    art: [{ icon: Repeat }, { text: "$10" }, { text: "24/5" }, { icon: BarChart3 }],
  },
  etfs: {
    href: "/markets/etfs",
    featured: { sym: "SPY", name: "S&P 500 ETF Trust", price: "$548.12", change: "+$3.86 (+0.71%)", color: "#c9a227", glyph: "S" },
    trending: [
      { sym: "QQQ", name: "Nasdaq 100 ETF", price: "$472.90", change: "+$5.52 (+1.18%)", color: "#2f6fe0", glyph: "Q" },
      { sym: "VTI", name: "Total US Market ETF", price: "$271.35", change: "+$1.78 (+0.66%)", color: "#8b1a1a", glyph: "V" },
      { sym: "GLD", name: "Gold ETF", price: "$214.08", change: "-$0.47 (-0.22%)", color: "#b8860b", glyph: "G" },
    ],
    art: [{ icon: Layers }, { text: "$0" }, { icon: Search }, { icon: PieChart }],
  },
  crypto: {
    href: "/markets/crypto",
    featured: { sym: "BTC", name: "Bitcoin", price: "$69,259.27", change: "+$1,251.40 (+1.84%)", color: "#f7931a", Icon: Bitcoin },
    trending: [
      { sym: "ETH", name: "Ethereum", price: "$3,582.56", change: "+$79.15 (+2.26%)", color: "#627eea", glyph: "Ξ" },
      { sym: "SOL", name: "Solana", price: "$172.40", change: "+$6.79 (+4.10%)", color: "#1b1b2f", glyph: "S" },
      { sym: "USDT", name: "Tether", price: "$0.9992", change: "+$0.0001 (+0.01%)", color: "#26a17b", glyph: "₮" },
    ],
    art: [{ icon: Coins }, { icon: ShieldCheck }, { icon: PieChart }, { icon: Wallet }],
  },
};

const ORDER: TabKey[] = ["stocks", "etfs", "crypto"];
const CREAM = "#efe9d6";
const up = (c: string) => !c.trim().startsWith("-");

/* Marble texture for the phone backdrop (SVG turbulence, no image file). */
const MARBLE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.006 0.022' numOctaves='5' seed='7'/><feColorMatrix values='0 0 0 0 0.78  0 0 0 0 0.88  0 0 0 0 0.84  0 0 0 2.2 -1.05'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function HomeMarkets() {
  const t = useTranslations("homeMarkets");
  const [tab, setTab] = useState<TabKey>("stocks");
  const cfg = TABS[tab];

  return (
    <section className="w-full bg-[#001011] text-white" data-no-reveal>
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28">
        <h2 className="text-center text-[34px] sm:text-[46px] lg:text-[60px] leading-[1.08] font-bold tracking-[-0.02em]" style={{ color: CREAM }}>
          {t("title")}
        </h2>

        {/* Segmented tab switcher */}
        <div className="mt-8 lg:mt-10 flex justify-center">
          <div role="tablist" aria-label={t("tabsLabel")} className="inline-flex gap-2 p-2 rounded-full border border-white/15 bg-white/[0.04]">
            {ORDER.map((k) => {
              const active = k === tab;
              return (
                <button
                  key={k}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setTab(k)}
                  className={`h-[52px] sm:h-[58px] min-w-[96px] sm:min-w-[150px] px-5 sm:px-8 rounded-full text-[17px] sm:text-[20px] font-medium transition-colors duration-300 ${
                    active ? "bg-[#5fd17a] text-[#001011]" : "border border-white/15 bg-white/[0.06] text-white/60 hover:text-white"
                  }`}
                >
                  {t(`tab_${k}`)}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={tab}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-6 lg:gap-10 items-start"
          >
            {/* Phone showcase */}
            <div>
              <PhoneShowcase featured={cfg.featured} trending={cfg.trending} trendingLabel={t("trending")} />
              <p className="mt-4 text-center text-[15px] text-white/55">{t("illustrative")}</p>
            </div>

            {/* Feature cards + CTA */}
            <div>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {cfg.art.map((a, i) => (
                  <div key={i} className="rounded-[22px] border border-white/20 bg-[#1c2121] px-4 sm:px-6 pt-6 pb-7 flex flex-col items-center text-center">
                    <div className="h-[120px] sm:h-[150px] lg:h-[130px] w-full flex items-center justify-center">
                      {"icon" in a ? <a.icon className="w-[96px] h-[96px] sm:w-[118px] sm:h-[118px] lg:w-[104px] lg:h-[104px]" strokeWidth={0.9} color={CREAM} /> : <OutlineFigure text={a.text} />}
                    </div>
                    <p className="mt-4 text-[15px] sm:text-[18px] leading-[1.35] font-medium" style={{ color: CREAM }}>
                      {t(`${tab}Card${i + 1}`)}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-[15px] leading-[1.6] text-white/60">
                {t(`${tab}Disclaimer`)}{" "}
                <Link href="/terms" className="underline underline-offset-4 hover:text-white">{t("feesLink")}</Link>
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link href="/sign-up" className="btn-fx inline-flex sm:flex-1 items-center justify-center h-[58px] px-8 rounded-full bg-[#5fd17a] text-[#001011] text-[18px] font-semibold hover:bg-[#74dd8c]">
                  {t("cta")}
                </Link>
                <Link href={cfg.href} className="btn-fx inline-flex items-center justify-center gap-2 h-[58px] px-8 rounded-full border border-white/30 text-white text-[16px] font-semibold hover:border-[#5fd17a] hover:text-[#5fd17a]">
                  {t(`${tab}Explore`)} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ── Phone mock-up on a marble slab ─────────────────────────── */
function PhoneShowcase({ featured, trending, trendingLabel }: { featured: Asset; trending: Asset[]; trendingLabel: string }) {
  return (
    <div
      className="relative h-[520px] sm:h-[600px] rounded-[26px] border border-white/25 overflow-hidden"
      style={{ backgroundColor: "#16302c", backgroundImage: `${MARBLE}, radial-gradient(circle at 30% 20%, #234a43, #0c1f1c 75%)`, backgroundSize: "cover" }}
    >
      {/* keyboard corner, like a desk shot */}
      <div className="absolute -left-6 -top-6 w-[150px] h-[70px] rotate-[8deg] rounded-xl bg-[#e9e9e6] shadow-lg">
        <div className="grid grid-cols-5 gap-1.5 p-3 pt-8">
          {Array.from({ length: 5 }).map((_, i) => <span key={i} className="h-4 rounded bg-white shadow-sm" />)}
        </div>
      </div>

      {/* phone */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[52px] w-[78%] max-w-[360px] h-[640px] rounded-[48px] bg-[#0b0b0c] border-[7px] border-[#2a2a2c] shadow-[0_30px_80px_rgba(0,0,0,0.65)] px-5 pt-4">
        <div className="flex items-center justify-between text-[11px] font-semibold text-white/80 px-2">
          <span>9:41</span>
          <span className="w-[86px] h-[24px] rounded-full bg-black" />
          <span className="tracking-[2px]">●●▮</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"><Menu className="w-4 h-4 text-white/70" /></span>
          <span className="flex gap-2 rounded-full bg-white/10 px-3 py-2"><Search className="w-4 h-4 text-white/70" /><Bell className="w-4 h-4 text-white/70" /></span>
        </div>

        {/* featured asset */}
        <div className="mt-4 rounded-2xl bg-[#1b1b1d] p-4">
          <div className="flex justify-center py-3">
            <span className="w-[74px] h-[74px] rounded-full flex items-center justify-center text-white text-[30px] font-bold" style={{ background: featured.color }}>
              {featured.Icon ? <featured.Icon className="w-10 h-10" /> : featured.glyph}
            </span>
          </div>
          <div className="mt-2 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[12px] font-bold text-white">{featured.sym}</p>
              <p className="text-[10px] text-white/55 truncate">{featured.name}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[12px] font-semibold text-white tabular-nums">{featured.price}</p>
              <p className={`text-[9.5px] tabular-nums ${up(featured.change) ? "text-[#5fd17a]" : "text-[#ff7a7a]"}`}>{featured.change}</p>
            </div>
          </div>
        </div>

        <p className="mt-5 text-[13px] font-semibold text-white">{trendingLabel} ›</p>
        <div className="mt-2.5 rounded-2xl bg-[#1b1b1d] divide-y divide-white/10">
          {trending.map((a) => (
            <div key={a.sym} className="flex items-center gap-3 px-3.5 py-3">
              <span className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-[15px] font-bold shrink-0" style={{ background: a.color }}>{a.glyph}</span>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-bold text-white">{a.sym}</p>
                <p className="text-[10px] text-white/55 truncate">{a.name}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[12px] font-semibold text-white tabular-nums">{a.price}</p>
                <p className={`text-[9.5px] tabular-nums ${up(a.change) ? "text-[#5fd17a]" : "text-[#ff7a7a]"}`}>{a.change}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Big outlined figure with a 3-D offset, e.g. "$10", "24/5" ── */
function OutlineFigure({ text }: { text: string }) {
  const w = 60 + text.length * 52;
  return (
    <svg viewBox={`0 0 ${w} 120`} className="h-[96px] sm:h-[118px] lg:h-[104px] w-auto max-w-full" aria-hidden>
      <g fontFamily="Arial Black, Arial, sans-serif" fontWeight={900} fontSize={96} fill="none" strokeLinejoin="round">
        <text x="14" y="104" stroke={CREAM} strokeOpacity={0.35} strokeWidth={2}>{text}</text>
        <text x="8" y="98" stroke={CREAM} strokeWidth={2.4} fill="#1c2121">{text}</text>
      </g>
    </svg>
  );
}
