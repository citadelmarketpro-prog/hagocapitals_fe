"use client";

import { useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MarketVisual, { type Visual } from "./MarketVisual";

export interface Slide {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  visual: Visual;
}

export default function FeatureCarousel({ slides, prevLabel, nextLabel }: { slides: Slide[]; prevLabel: string; nextLabel: string }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (d: number) => {
    setDir(d);
    setI((x) => (x + d + slides.length) % slides.length);
  };
  const s = slides[i];

  return (
    <div className="relative rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 bg-[#1c3b30]" data-no-reveal>
      {/* text panel */}
      <div className="relative flex flex-col p-8 sm:p-12 lg:p-16 min-h-[380px] lg:min-h-[540px]">
        <AnimatePresence mode="wait" custom={dir}>
          <m.div
            key={i}
            custom={dir}
            initial={{ opacity: 0, x: 24 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 * dir }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[#5fd17a]">{s.eyebrow}</p>
            <h3 className="mt-4 text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.15] font-semibold text-white">{s.title}</h3>
            <p className="mt-4 text-[16px] lg:text-[18px] leading-[1.6] text-white/80">{s.body}</p>
            <Link href={s.href} className="btn-fx btn-fx-primary mt-8 inline-flex items-center h-[54px] px-9 rounded-full text-[16px] font-bold">
              {s.cta}
            </Link>
          </m.div>
        </AnimatePresence>

        <div className="mt-auto pt-10 flex items-center gap-4">
          <button type="button" onClick={() => go(-1)} aria-label={prevLabel}
            className="w-[60px] h-[60px] rounded-full border border-[#5fd17a] text-[#5fd17a] flex items-center justify-center hover:bg-[#5fd17a] hover:text-[#001011] transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={nextLabel}
            className="w-[60px] h-[60px] rounded-full border border-[#5fd17a] text-[#5fd17a] flex items-center justify-center hover:bg-[#5fd17a] hover:text-[#001011] transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="ml-3 flex gap-2" aria-hidden>
            {slides.map((_, k) => (
              <span key={k} className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-6 bg-[#5fd17a]" : "w-1.5 bg-white/30"}`} />
            ))}
          </div>
        </div>
      </div>

      {/* visual panel */}
      <div className="relative min-h-[340px] lg:min-h-[540px] overflow-hidden">
        <AnimatePresence initial={false}>
          <m.div
            key={i}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <MarketVisual v={s.visual} />
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
