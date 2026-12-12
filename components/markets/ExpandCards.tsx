"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import {
  ArrowLeftRight, TrendingUp, Coins, BarChart3, Wallet, Layers, Users, PieChart, Repeat, Globe2, ShieldCheck, Gem, Clock3,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  swap: ArrowLeftRight, trend: TrendingUp, coins: Coins, chart: BarChart3,
  wallet: Wallet, layers: Layers, users: Users, pie: PieChart, repeat: Repeat,
  globe: Globe2, shield: ShieldCheck, gem: Gem, clock: Clock3,
};

export interface ExpandCard {
  icon: string;
  title: string;
  points: string[];
}

/**
 * Row of four cards. On desktop the active card (hover or click) widens and
 * reveals its bullet list; the others stay narrow. On mobile every card is
 * stacked and fully open.
 */
export default function ExpandCards({ cards }: { cards: ExpandCard[] }) {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Desktop: expanding row */}
      <div className="hidden lg:flex gap-6 h-[440px]" data-no-reveal>
        {cards.map((c, i) => {
          const Icon = ICONS[c.icon] ?? TrendingUp;
          const open = i === active;
          return (
            <m.button
              key={c.title}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-expanded={open}
              animate={{ flexGrow: open ? 2.4 : 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 32 }}
              className={`relative basis-0 min-w-0 flex flex-col justify-start text-left rounded-[28px] border p-9 overflow-hidden transition-colors duration-300 ${
                open ? "bg-[#10292a] border-white/20" : "bg-[#0a1c1d] border-white/10 hover:border-white/20"
              }`}
            >
              <div className={`flex ${open ? "flex-row items-center gap-5" : "flex-col items-start gap-8"}`}>
                <span className="shrink-0 w-[52px] h-[52px] rounded-xl bg-[#06811d]/25 text-[#5fd17a] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="text-[24px] xl:text-[26px] leading-[1.2] font-bold text-white">{c.title}</h3>
              </div>
              <AnimatePresence>
                {open && (
                  <m.ul
                    key="pts"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.3 } }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    className="mt-8 space-y-3 min-w-[300px]"
                  >
                    {c.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[16px] leading-[1.55] text-white/80">
                        <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-[#5fd17a]" />
                        {p}
                      </li>
                    ))}
                  </m.ul>
                )}
              </AnimatePresence>
            </m.button>
          );
        })}
      </div>

      {/* Mobile / tablet: stacked */}
      <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-5">
        {cards.map((c) => {
          const Icon = ICONS[c.icon] ?? TrendingUp;
          return (
            <div key={c.title} className="rounded-[24px] border border-white/10 bg-[#0a1c1d] p-7">
              <div className="flex items-center gap-4">
                <span className="shrink-0 w-12 h-12 rounded-xl bg-[#06811d]/25 text-[#5fd17a] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="text-[21px] leading-[1.25] font-bold text-white">{c.title}</h3>
              </div>
              <ul className="mt-6 space-y-2.5">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] leading-[1.55] text-white/80">
                    <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-[#5fd17a]" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </>
  );
}
