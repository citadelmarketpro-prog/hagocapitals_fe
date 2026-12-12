import Image from "next/image";
import { BookOpen, GraduationCap, PenLine, Search, Bell } from "lucide-react";

export interface Ticker {
  sym: string;
  name: string;
  price: string;
  change: string; // e.g. "+2.4%" or "-0.8%"
}

export type Visual =
  | { kind: "image"; src: string; alt: string }
  | { kind: "academy" }
  | { kind: "phone"; title: string; tabs: string[]; tickers: Ticker[] }
  | { kind: "chart"; label: string; value: string; change: string; available: string; invested: string };

const up = (c: string) => !c.trim().startsWith("-");

/** Right-hand panel of a feature slide: a photo or a coded product mock-up. */
export default function MarketVisual({ v }: { v: Visual }) {
  if (v.kind === "image") {
    return <Image src={v.src} alt={v.alt} fill className="object-cover" sizes="(min-width:1024px) 600px, 100vw" />;
  }

  if (v.kind === "academy") {
    return (
      <div className="absolute inset-0 bg-[#000a0b] overflow-hidden">
        {/* spotlight */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[140%] h-full bg-[radial-gradient(ellipse_at_50%_100%,rgba(95,209,122,0.22),transparent_60%)]" />
        <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[70%] h-[85%] bg-gradient-to-t from-white/10 to-transparent [clip-path:polygon(35%_0,65%_0,100%_100%,0_100%)]" />
        <div className="absolute left-[22%] top-[20%] rotate-[-30deg] text-white/80"><PenLine className="w-14 h-14" strokeWidth={1.2} /></div>
        <div className="absolute right-[20%] top-[30%] rotate-[12deg] text-white/85"><GraduationCap className="w-24 h-24" strokeWidth={1} /></div>
        <div className="absolute left-[30%] top-[44%] rotate-[-8deg] text-white/60"><BookOpen className="w-12 h-12" strokeWidth={1.2} /></div>
        <div className="absolute left-1/2 bottom-[9%] -translate-x-1/2 w-[58%] h-[22%] rounded-[22px] border border-white/30 bg-white/5 skew-x-[-12deg] flex items-center justify-center">
          <span className="w-14 h-14 rounded-full bg-[#001011] border border-white/40 flex items-center justify-center text-[#5fd17a] text-[22px] font-bold">✓</span>
        </div>
      </div>
    );
  }

  if (v.kind === "phone") {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,#1d4a3a,#001011_70%)] flex items-center justify-center overflow-hidden">
        <div className="relative w-[260px] sm:w-[280px] h-[118%] translate-y-[10%] rotate-[-8deg] rounded-[44px] border-[6px] border-[#2a3536] bg-[#060f10] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] px-5 pt-5">
          <div className="mx-auto w-24 h-6 rounded-full bg-black" />
          <div className="mt-4 flex items-center justify-between text-white/60">
            <Search className="w-4 h-4" /><Bell className="w-4 h-4" />
          </div>
          <div className="mt-3 flex gap-3 text-[11px] font-semibold text-white/50 whitespace-nowrap overflow-hidden">
            {v.tabs.map((t, i) => (
              <span key={t} className={i === 0 ? "text-white" : ""}>{t}</span>
            ))}
          </div>
          <p className="mt-4 text-[14px] font-bold text-white">{v.title} ›</p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {v.tickers.slice(0, 2).map((t, i) => (
              <div key={t.sym} className={`rounded-2xl p-3 ${i === 0 ? "bg-[#e5b53b] text-[#001011]" : "bg-[#1b2627] text-white"}`}>
                <p className="text-[11px] font-bold">{t.sym}</p>
                <p className="mt-6 text-[13px] font-bold tabular-nums">{t.price}</p>
                <p className={`text-[10px] font-semibold ${i === 0 ? "text-[#001011]/70" : up(t.change) ? "text-[#5fd17a]" : "text-[#ff7a7a]"}`}>{t.change}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-2">
            {v.tickers.slice(2).map((t) => (
              <div key={t.sym} className="flex items-center gap-3 rounded-xl bg-[#121c1d] px-3 py-2.5">
                <span className="w-8 h-8 rounded-full bg-[#06811d]/30 text-[#5fd17a] text-[10px] font-bold flex items-center justify-center">{t.sym.replace(/[^A-Z0-9]/g, "").slice(0, 2)}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-bold text-white">{t.sym}</p>
                  <p className="text-[10px] text-white/50 truncate">{t.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-[12px] font-semibold text-white tabular-nums">{t.price}</p>
                  <p className={`text-[10px] font-semibold ${up(t.change) ? "text-[#5fd17a]" : "text-[#ff7a7a]"}`}>{t.change}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // chart: virtual portfolio
  return (
    <div className="absolute inset-0 bg-[#000a0b] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-x-0 bottom-0 h-1/2 opacity-40 bg-[repeating-linear-gradient(115deg,transparent_0_14px,rgba(95,209,122,0.35)_14px_16px)] [mask-image:linear-gradient(to_top,black,transparent)]" />
      <div className="relative w-[280px] sm:w-[300px] h-[112%] translate-y-[8%] rounded-[44px] border-[3px] border-[#5fd17a]/60 bg-[#060f10] px-6 pt-6 shadow-[0_0_60px_-10px_rgba(95,209,122,0.35)]">
        <div className="flex items-center justify-between text-[11px] text-white/70">
          <span>9:41</span><span className="w-20 h-5 rounded-full bg-black" /><span>●●●</span>
        </div>
        <p className="mt-8 text-[12px] text-white/70">{v.label}</p>
        <p className="mt-1 text-[30px] font-bold text-[#4ea8ff] tabular-nums">{v.value}</p>
        <p className="text-[11px] font-semibold text-[#5fd17a]">▲ {v.change}</p>
        <svg viewBox="0 0 240 110" className="mt-6 w-full h-[110px]" aria-hidden>
          <defs>
            <linearGradient id="mvfill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#5fd17a" stopOpacity="0.35" />
              <stop offset="1" stopColor="#5fd17a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 80 L20 76 L38 82 L56 70 L74 74 L92 66 L110 72 L128 60 L146 64 L164 52 L182 58 L200 40 L218 34 L240 6 L240 110 L0 110 Z" fill="url(#mvfill)" />
          <path d="M0 80 L20 76 L38 82 L56 70 L74 74 L92 66 L110 72 L128 60 L146 64 L164 52 L182 58 L200 40 L218 34 L240 6" fill="none" stroke="#5fd17a" strokeWidth="2" />
        </svg>
        <div className="mt-4 flex justify-between text-[10px] text-white/60">
          {["1W", "1M", "3M", "6M", "1Y", "MAX"].map((p, i) => (
            <span key={p} className={i === 1 ? "px-2 py-0.5 rounded-full border border-white/60 text-white" : ""}>{p}</span>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-[#121c1d] p-3">
            <p className="text-[10px] text-white/60">{v.available}</p>
            <p className="mt-1 text-[13px] font-bold text-white tabular-nums">$58,229.77</p>
          </div>
          <div className="rounded-xl bg-[#121c1d] p-3">
            <p className="text-[10px] text-white/60">{v.invested}</p>
            <p className="mt-1 text-[13px] font-bold text-white tabular-nums">$10,000.00</p>
          </div>
        </div>
      </div>
    </div>
  );
}
