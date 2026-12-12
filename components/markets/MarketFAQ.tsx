"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface FaqTab {
  label: string;
  items: { q: string; a: string }[];
}

export default function MarketFAQ({ tabs }: { tabs: FaqTab[] }) {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div data-no-reveal>
      <div role="tablist" className="flex flex-wrap justify-center gap-2.5">
        {tabs.map((t, k) => (
          <button
            key={t.label}
            role="tab"
            type="button"
            aria-selected={k === tab}
            onClick={() => { setTab(k); setOpen(null); }}
            className={`h-[46px] px-6 rounded-full border text-[16px] font-medium transition-colors ${
              k === tab
                ? "border-[#5fd17a] text-[#5fd17a] ring-2 ring-[#5fd17a]/40 ring-offset-2 ring-offset-[#001011]"
                : "border-white/20 text-white/75 hover:text-white hover:border-white/40"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-10 space-y-4">
        {tabs[tab].items.map((it, k) => {
          const isOpen = open === k;
          return (
            <div key={it.q} className={`rounded-[20px] border transition-colors ${isOpen ? "border-white/25 bg-[#0a1c1d]" : "border-white/12 bg-transparent hover:border-white/25"}`}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : k)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-6 px-6 sm:px-10 py-6 text-left"
              >
                <span className="text-[17px] lg:text-[19px] text-white">{it.q}</span>
                <ChevronDown className={`w-5 h-5 shrink-0 text-white/70 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 sm:px-10 pb-7 -mt-1 text-[15px] lg:text-[17px] leading-[1.7] text-white/75">{it.a}</p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
