"use client";

import { useId, useState } from "react";

type Tier = { name: string; min: number; rate: number };

type Labels = {
  assetsLabel: string;
  tierLabel: string;
  monthlyLabel: string;
  yearlyLabel: string;
  belowTier: string;
  perYear: string;
  note: string;
};

const STEPS = [5_000, 10_000, 25_000, 50_000, 100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000];

const usd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

/** Slider over copied-asset levels → tier + estimated payout (annual rate, paid monthly). */
export default function PayoutEstimator({ tiers, labels }: { tiers: Tier[]; labels: Labels }) {
  const id = useId();
  const [idx, setIdx] = useState(4);
  const assets = STEPS[idx];
  const tier = [...tiers].reverse().find((t) => assets >= t.min);
  const yearly = tier ? (assets * tier.rate) / 100 : 0;
  const monthly = yearly / 12;
  const fill = (idx / (STEPS.length - 1)) * 100;

  return (
    <div className="rounded-[26px] bg-white border border-[#e2ebe7] p-6 sm:p-8 shadow-[0_30px_70px_-40px_rgba(0,16,17,0.45)]">
      <label htmlFor={id} className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#777777]">
        {labels.assetsLabel}
      </label>
      <p className="mt-2 text-[34px] sm:text-[40px] font-bold text-[#001011] tabular-nums">{usd(assets)}</p>
      <input
        id={id}
        type="range"
        min={0}
        max={STEPS.length - 1}
        step={1}
        value={idx}
        onChange={(e) => setIdx(Number(e.target.value))}
        aria-valuetext={usd(assets)}
        className="mt-5 w-full h-2 rounded-full appearance-none cursor-pointer accent-[#06811d]"
        style={{ background: `linear-gradient(to right, #06811d ${fill}%, #e3ebe7 ${fill}%)` }}
      />
      <div className="mt-2 flex justify-between text-[12px] text-[#888888] tabular-nums">
        <span>{usd(STEPS[0])}</span>
        <span>{usd(STEPS[STEPS.length - 1])}</span>
      </div>

      <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-2xl bg-[#f4f8f6] px-4 py-4">
          <p className="text-[12px] text-[#777777]">{labels.tierLabel}</p>
          <p className="mt-1 text-[18px] font-bold text-[#001011]">{tier ? tier.name : "—"}</p>
          {tier && <p className="text-[12px] text-[#06811d] font-semibold">{tier.rate}% {labels.perYear}</p>}
        </div>
        <div className="rounded-2xl bg-[#001011] px-4 py-4">
          <p className="text-[12px] text-white/60">{labels.monthlyLabel}</p>
          <p className="mt-1 text-[22px] font-bold text-[#5fd17a] tabular-nums">{usd(monthly)}</p>
        </div>
        <div className="rounded-2xl bg-[#f4f8f6] px-4 py-4">
          <p className="text-[12px] text-[#777777]">{labels.yearlyLabel}</p>
          <p className="mt-1 text-[18px] font-bold text-[#001011] tabular-nums">{usd(yearly)}</p>
        </div>
      </div>
      {!tier && <p className="mt-4 text-[13px] text-[#777777]">{labels.belowTier}</p>}
      <p className="mt-5 text-[12px] leading-[1.6] text-[#888888]">{labels.note}</p>
    </div>
  );
}
