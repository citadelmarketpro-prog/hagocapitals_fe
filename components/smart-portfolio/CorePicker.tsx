"use client";

/**
 * "Choose your core" — numbered list of Core portfolios that auto-advances.
 * The active number gets a ring that fills while it's selected; the card on
 * the right shows that portfolio's illustrative asset mix. Clicking a row
 * selects it (and restarts the timer); hovering the block pauses it.
 */

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";

export interface CoreItem {
  name: string;
  tagline: string;
  /** percentages, in the same order as `allocationLabels` */
  allocation: number[];
}

const CYCLE_MS = 5000;
const BAR_COLORS = ["#5fd17a", "#e8f1ed", "#e5b53b", "#4a9e8a"];
const RING_R = 30;
const RING_C = 2 * Math.PI * RING_R;

export default function CorePicker({
  items,
  allocationLabels,
  cardEyebrow,
  cardNote,
}: {
  items: CoreItem[];
  allocationLabels: string[];
  cardEyebrow: string;
  cardNote: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % items.length), CYCLE_MS);
    return () => clearTimeout(id);
  }, [active, paused, items.length]);

  const current = items[active];
  const [first, ...rest] = current.name.split(" ");

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* numbered list */}
      <ol className="flex flex-col gap-2 sm:gap-4">
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <li key={item.name}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group w-full flex items-center gap-4 sm:gap-6 text-left py-2"
                aria-current={isActive}
              >
                <span className="relative shrink-0 w-[60px] h-[60px] sm:w-[72px] sm:h-[72px] flex items-center justify-center">
                  <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 72 72" aria-hidden>
                    <circle cx="36" cy="36" r={RING_R} fill={isActive ? "#06811d" : "#e7efeb"} />
                    {isActive && (
                      <m.circle
                        key={`${active}-${paused}`}
                        cx="36" cy="36" r={RING_R + 4}
                        fill="none" stroke="#06811d" strokeWidth="3" strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * (RING_R + 4)}
                        initial={{ strokeDashoffset: 2 * Math.PI * (RING_R + 4) }}
                        animate={{ strokeDashoffset: paused ? 2 * Math.PI * (RING_R + 4) * 0.0001 : 0 }}
                        transition={{ duration: paused ? 0.3 : CYCLE_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </svg>
                  <span className={`relative text-[20px] sm:text-[24px] font-extrabold tracking-tight ${isActive ? "text-white" : "text-[#8aa39a]"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className={`block text-[20px] sm:text-[26px] font-bold leading-tight transition-colors ${isActive ? "text-[#001011]" : "text-[#9fb2ab] group-hover:text-[#5d716a]"}`}>
                    {item.name}
                  </span>
                  <span className={`block mt-1 text-[13px] sm:text-[15px] transition-colors ${isActive ? "text-[#444444]" : "text-[#b3c2bc] group-hover:text-[#7d8f88]"}`}>
                    {item.tagline}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* portfolio card */}
      <div className="relative">
        <div className="absolute -inset-4 rounded-[32px] bg-[#06811d]/10 blur-2xl" aria-hidden />
        <div className="relative rounded-[28px] bg-[#001011] text-white p-7 sm:p-10 overflow-hidden min-h-[420px] shadow-[0_30px_60px_-30px_rgba(0,16,17,0.6)]">
          <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-[#06811d]/25" aria-hidden />
          <AnimatePresence mode="wait">
            <m.div
              key={current.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/50">{cardEyebrow}</p>
              <p className="mt-4 font-black uppercase leading-[0.9] tracking-tight text-[46px] sm:text-[60px]">
                {first}
                <br />
                <span className="text-[#5fd17a]">{rest.join(" ")}</span>
              </p>
              <p className="mt-4 text-[14px] text-white/70">{current.tagline}</p>

              {/* stacked allocation bar */}
              <div className="mt-8 flex h-3 rounded-full overflow-hidden bg-white/10">
                {current.allocation.map((pct, i) =>
                  pct > 0 ? (
                    <m.div
                      key={i}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      style={{ backgroundColor: BAR_COLORS[i] }}
                    />
                  ) : null,
                )}
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
                {allocationLabels.map((label, i) => (
                  <li key={label} className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="flex items-center gap-2 text-white/75">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: BAR_COLORS[i] }} />
                      {label}
                    </span>
                    <span className="font-semibold tabular-nums">{current.allocation[i]}%</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[11px] text-white/40">{cardNote}</p>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// keep the constant referenced for readers tuning the ring size
void RING_C;
