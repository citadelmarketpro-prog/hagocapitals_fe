"use client";

import { useState } from "react";
import useSWR from "swr";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";
import { useDashboardTheme } from "@/context/DashboardThemeContext";

/* ════════════════════════════════════════════════════════════════
 NET P&L + MY PERFORMANCE — ported from velixsync's calendar page.
 Both read /api/dashboard/performance/, built from the user's real
 CopyTrade records (see core.views.PerformanceView).
════════════════════════════════════════════════════════════════ */

type Period = "all" | "week" | "month" | "year";

interface RadarMetrics {
  win_rate: number;
  avg_win: number;
  avg_loss: number;
  avg_gain_pct: number;
  profit_factor: number;
}

interface PerformanceResponse {
  success: boolean;
  daily_pnl: Record<string, number>;
  summary: {
    total_trades: number;
    trading_days: number;
    total_closed_trades: number;
    wins: number;
    losses: number;
    win_rate: number;
    total_return_pct: number;
    total_pnl: number;
  };
  radar: { you: RadarMetrics; average_trader: RadarMetrics };
}

const CARD =
  "rounded-xl bg-white/55 dark:bg-white/5 border border-white/90 dark:border-transparent dark:shadow-card-dark backdrop-blur-2xl";
const LABEL_COLOR = "text-[#888888] dark:text-white/55";
const GREEN = "#16a34a";
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "$2k", "$20k", "-$1.4M", "$85" */
function formatCompactUSD(n: number): string {
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  if (abs >= 1_000_000) {
    const v = abs / 1_000_000;
    return `${sign}$${v % 1 === 0 ? v.toFixed(0) : v.toFixed(1)}M`;
  }
  if (abs >= 1_000) {
    const v = abs / 1_000;
    return `${sign}$${v % 1 === 0 ? v.toFixed(0) : v.toFixed(1)}k`;
  }
  return `${sign}$${abs.toFixed(abs < 10 ? 2 : 0)}`;
}

function currentMonth() {
  const d = new Date();
  return { year: d.getFullYear(), month: d.getMonth() + 1 };
}

function performanceKey(year: number, month: number, period: Period) {
  return `/api/dashboard/performance/?year=${year}&month=${month}&period=${period}`;
}

/* ── Net P&L summary bar (all time) ───────────────────────────── */

export function NetPnlBar() {
  const { year, month } = currentMonth();
  const { data } = useSWR<PerformanceResponse>(performanceKey(year, month, "all"));

  const ok = data?.success;
  const summary = ok ? data.summary : null;
  const totalPnl = summary?.total_pnl ?? 0;
  const avgWin = ok ? data.radar.you.avg_win : 0;
  const avgLoss = ok ? data.radar.you.avg_loss : 0;
  const profitFactor = ok ? data.radar.you.profit_factor : 0;
  const tradingDays = summary?.trading_days ?? 0;
  const winTotal = avgWin + Math.abs(avgLoss);
  const winShare = winTotal > 0 ? (avgWin / winTotal) * 100 : 50;

  return (
    <div className={`${CARD} overflow-hidden sm:p-5`}>
      <div className="divide-y divide-black/[0.06] dark:divide-white/10 sm:divide-y-0 sm:grid sm:grid-cols-5 sm:gap-2 sm:divide-x">
        <Stat label="NET P&L" align="left" className="sm:pr-2">
          <p className={`text-xl sm:text-2xl font-bold ${totalPnl > 0 ? "text-[#16a34a]" : totalPnl < 0 ? "text-[#dc2626]" : "text-[#001011] dark:text-white"}`}>
            {totalPnl >= 0 ? "" : "-"}{formatCompactUSD(Math.abs(totalPnl))}
          </p>
        </Stat>

        <Stat label="AVG WIN / LOSS" className="sm:px-2">
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <span className="text-[#16a34a] shrink-0">{formatCompactUSD(avgWin)}</span>
            <span className="flex-1 h-1.5 rounded-full bg-black/[0.08] dark:bg-white/10 overflow-hidden min-w-[40px]">
              <span className="flex h-full">
                <span className="bg-[#16a34a] h-full" style={{ width: `${winShare}%` }} />
                <span className="bg-[#dc2626] h-full" style={{ width: `${100 - winShare}%` }} />
              </span>
            </span>
            <span className="text-[#dc2626] shrink-0">-{formatCompactUSD(Math.abs(avgLoss))}</span>
          </div>
        </Stat>

        <Stat label="PROFIT FACTOR" className="sm:px-2">
          <p className={`text-xl sm:text-2xl font-bold ${profitFactor > 1 ? "text-[#16a34a]" : "text-[#dc2626]"}`}>
            {profitFactor.toFixed(2)}
          </p>
        </Stat>

        <Stat label="WIN RATE" className="sm:px-2">
          <p className="text-xl sm:text-2xl font-bold text-[#001011] dark:text-white">{(summary?.win_rate ?? 0).toFixed(1)}%</p>
          <p className={`text-[10px] ${LABEL_COLOR}`}>{summary?.wins ?? 0}W / {summary?.losses ?? 0}L</p>
        </Stat>

        <Stat label="TOTAL TRADES" className="sm:pl-2">
          <p className="text-xl sm:text-2xl font-bold text-[#001011] dark:text-white">{summary?.total_trades ?? 0}</p>
          <p className={`text-[10px] ${LABEL_COLOR}`}>{tradingDays} trading {tradingDays === 1 ? "day" : "days"}</p>
        </Stat>
      </div>
    </div>
  );
}

function Stat({
  label, align = "center", className, children,
}: { label: string; align?: "left" | "center"; className?: string; children: React.ReactNode }) {
  return (
    <div className={`px-4 py-3 sm:p-0 ${align === "left" ? "text-left" : "text-center sm:text-left"} ${className ?? ""}`}>
      <p className={`text-[10px] font-semibold tracking-wide mb-1 ${LABEL_COLOR}`}>{label}</p>
      {children}
    </div>
  );
}

/* ── My Performance panel (radar: you vs. average trader) ─────── */

const METRIC_LABELS: { key: keyof RadarMetrics; label: string }[] = [
  { key: "win_rate", label: "Win Rate" },
  { key: "avg_loss", label: "Average Loss" },
  { key: "avg_win", label: "Average Win" },
  { key: "avg_gain_pct", label: "Average Gain" },
  { key: "profit_factor", label: "Profit Factor" },
];

/** Each axis normalised on its own so the bigger of {you, average} reaches
 * 100 — lets %, $ and ratio metrics share one radar. */
function buildRadarData(you: RadarMetrics, avg: RadarMetrics) {
  return METRIC_LABELS.map(({ key, label }) => {
    const a = Math.abs(you[key]);
    const b = Math.abs(avg[key]);
    const scale = Math.max(a, b, 1e-9);
    return { metric: label, you: (a / scale) * 100, average: (b / scale) * 100 };
  });
}

function formatRaw(key: keyof RadarMetrics, v: number): string {
  if (key === "win_rate" || key === "avg_gain_pct") return `${v.toFixed(1)}%`;
  if (key === "profit_factor") return v.toFixed(2);
  return `$${v.toFixed(2)}`;
}

export function MyPerformancePanel() {
  const { year, month } = currentMonth();
  const [period, setPeriod] = useState<Period>("all");
  const { theme } = useDashboardTheme();
  const isDark = theme === "dark";
  const { data } = useSWR<PerformanceResponse>(performanceKey(year, month, period));

  const summary = data?.success ? data.summary : null;
  const radar = data?.success ? data.radar : null;
  const hasTrades = (summary?.total_closed_trades ?? 0) > 0;
  const radarData = radar ? buildRadarData(radar.you, radar.average_trader) : [];

  const periodLabel =
    period === "all" ? "ALL TIME" : period === "week" ? "THIS WEEK" : period === "year" ? `THIS YEAR ${year}` : `THIS MONTH ${MONTH_NAMES[month - 1].toUpperCase()} ${year}`;

  return (
    <div className={`${CARD} p-4 sm:p-5`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-xs font-semibold tracking-wide ${LABEL_COLOR}`}>MY PERFORMANCE</h3>
        <div className="flex rounded-lg overflow-hidden border border-black/[0.08] dark:border-white/10 text-xs">
          {(["all", "week", "month", "year"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-2.5 py-1 capitalize transition-colors ${
                period === p
                  ? "bg-[#16a34a] text-white font-semibold"
                  : "text-[#888888] dark:text-white/55 hover:bg-black/[0.04] dark:hover:bg-white/5"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 mb-4">
        <Row label="Total Closed Trades" value={summary ? String(summary.total_closed_trades) : "—"} />
        <Row label="Win Rate" value={summary ? `${summary.win_rate.toFixed(2)}%` : "—"} highlight />
        <Row label="Total Return" value={summary ? `${summary.total_return_pct.toFixed(2)}%` : "—"} highlight />
      </div>

      <p className={`text-[10px] font-semibold tracking-wide mb-1 ${LABEL_COLOR}`}>{periodLabel}</p>
      {data && !hasTrades && <p className="text-xs text-[#dc2626] mb-3">No trades in this range.</p>}

      <div className="h-64 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} outerRadius="70%">
            <PolarGrid stroke={isDark ? "rgba(255,255,255,0.1)" : "rgba(0,16,17,0.1)"} />
            <PolarAngleAxis dataKey="metric" tick={{ fill: isDark ? "#9ca3af" : "#888888", fontSize: 10 }} />
            <Radar name="Your Stats" dataKey="you" stroke={GREEN} fill={GREEN} fillOpacity={0.35} />
            <Radar name="Average Trader" dataKey="average" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.15} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-4 mt-1 text-[11px]">
        <span className="flex items-center gap-1.5 text-[#555555] dark:text-white/70">
          <span className="w-2 h-2 rounded-full bg-[#16a34a]" /> Your Stats
        </span>
        <span className="flex items-center gap-1.5 text-[#555555] dark:text-white/70">
          <span className="w-2 h-2 rounded-full bg-[#60a5fa]" /> Average Trader
        </span>
      </div>

      {radar && (
        <div className="mt-3 pt-3 border-t border-black/[0.06] dark:border-white/10 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px]">
          {METRIC_LABELS.map(({ key, label }) => (
            <div key={key} className="flex justify-between gap-2">
              <span className="text-[#888888] dark:text-white/55 truncate">{label}</span>
              <span className="text-[#001011] dark:text-white font-medium shrink-0">{formatRaw(key, radar.you[key])}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className={LABEL_COLOR}>{label}</span>
      <span className={`font-semibold ${highlight ? "text-[#16a34a]" : "text-[#001011] dark:text-white"}`}>{value}</span>
    </div>
  );
}


/* ── Stats tab body (velixsync "Stats" tab) ───────────────────── */

function formatUSD(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
}

export function StatsOverview() {
  const { year, month } = currentMonth();
  const [period, setPeriod] = useState<Period>("all");
  const { theme } = useDashboardTheme();
  const isDark = theme === "dark";
  const { data } = useSWR<PerformanceResponse>(performanceKey(year, month, period));
  const summary = data?.success ? data.summary : null;
  const radar = data?.success ? data.radar : null;

  return (
    <div className="flex flex-col gap-4 min-w-0">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-[16px] font-bold text-[#001011] dark:text-white">Stats</h2>
        <div className="flex rounded-lg overflow-hidden border border-black/[0.08] dark:border-white/10 text-xs">
          {(["all", "week", "month", "year"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 capitalize transition-colors ${
                period === p
                  ? "bg-[#16a34a] text-white font-semibold"
                  : `${LABEL_COLOR} hover:bg-black/[0.04] dark:hover:bg-white/5`
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Closed Trades" value={summary ? String(summary.total_closed_trades) : "—"} />
        <StatCard label="Win Rate" value={summary ? `${summary.win_rate.toFixed(2)}%` : "—"} accent />
        <StatCard label="Total Return" value={summary ? `${summary.total_return_pct.toFixed(2)}%` : "—"} accent />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`${CARD} p-5`}>
          <h3 className={`text-xs font-semibold tracking-wide mb-3 ${LABEL_COLOR}`}>YOU VS. AVERAGE TRADER</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radar ? buildRadarData(radar.you, radar.average_trader) : []} outerRadius="70%">
                <PolarGrid stroke={isDark ? "rgba(255,255,255,0.1)" : "rgba(0,16,17,0.1)"} />
                <PolarAngleAxis dataKey="metric" tick={{ fill: isDark ? "#9ca3af" : "#888888", fontSize: 11 }} />
                <Radar name="Your Stats" dataKey="you" stroke={GREEN} fill={GREEN} fillOpacity={0.35} />
                <Radar name="Average Trader" dataKey="average" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.15} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5 text-[#555555] dark:text-white/70">
              <span className="w-2 h-2 rounded-full bg-[#16a34a]" /> Your Stats
            </span>
            <span className="flex items-center gap-1.5 text-[#555555] dark:text-white/70">
              <span className="w-2 h-2 rounded-full bg-[#60a5fa]" /> Average Trader
            </span>
          </div>
        </div>

        <div className={`${CARD} p-5`}>
          <h3 className={`text-xs font-semibold tracking-wide mb-4 ${LABEL_COLOR}`}>BREAKDOWN</h3>
          {radar ? (
            <div className="space-y-3">
              {METRIC_LABELS.map(({ key, label }) => (
                <div key={key} className="flex items-center justify-between text-sm">
                  <span className={LABEL_COLOR}>{label}</span>
                  <span className="font-semibold text-[#001011] dark:text-white">
                    {key === "win_rate" || key === "avg_gain_pct"
                      ? `${radar.you[key].toFixed(2)}%`
                      : key === "profit_factor"
                      ? radar.you[key].toFixed(2)
                      : formatUSD(radar.you[key])}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className={`text-sm ${LABEL_COLOR}`}>No data yet.</p>
          )}
        </div>
      </div>

      <SeasonalityHeatmap />
    </div>
  );
}

function StatCard({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={`${CARD} p-4`}>
      <p className={`text-xs mb-1 ${LABEL_COLOR}`}>{label}</p>
      <p className={`text-2xl font-bold ${accent ? "text-[#16a34a]" : "text-[#001011] dark:text-white"}`}>{value}</p>
    </div>
  );
}

/* ── My Seasonality heatmap ───────────────────────────────────── */

interface SeasonalityCell {
  weekday: string;
  month: string;
  avg_pnl: number;
  trades: number;
}

const HEAT_WEEKDAYS = ["MON", "TUE", "WED", "THU", "FRI"];
const HEAT_MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function SeasonalityHeatmap() {
  const { data } = useSWR<{ success: boolean; grid: SeasonalityCell[] }>("/api/dashboard/performance/seasonality/");
  const grid = data?.success ? data.grid : [];
  const lookup = new Map(grid.map((c) => [`${c.weekday}-${c.month}`, c]));

  return (
    <div className={`${CARD} p-4 overflow-x-auto`}>
      <h3 className={`text-xs font-semibold tracking-wide mb-3 ${LABEL_COLOR}`}>MY SEASONALITY</h3>
      <div className="min-w-[420px]">
        <div className="flex">
          <div className="w-9 shrink-0" />
          {HEAT_MONTHS.map((m) => (
            <div key={m} className={`flex-1 text-center text-[9px] ${LABEL_COLOR}`}>{m}</div>
          ))}
        </div>
        {HEAT_WEEKDAYS.map((wd) => (
          <div key={wd} className="flex items-stretch mt-1">
            <div className={`w-9 shrink-0 flex items-center text-[9px] ${LABEL_COLOR}`}>{wd}</div>
            {HEAT_MONTHS.map((m) => {
              const cell = lookup.get(`${wd}-${m}`);
              const active = !!cell && cell.trades > 0;
              const opacity = active ? Math.min(0.85, 0.25 + Math.abs(cell.avg_pnl) / 3000) : 0.06;
              return (
                <div
                  key={m}
                  title={active ? `${wd} ${m}: ${formatCompactUSD(cell.avg_pnl)} avg (${cell.trades} trades)` : "No trades"}
                  className={`flex-1 aspect-square mx-px rounded-sm ${
                    !active ? "bg-black/[0.08] dark:bg-white/[0.03]" : cell.avg_pnl > 0 ? "bg-[#16a34a]" : "bg-[#dc2626]"
                  }`}
                  style={{ opacity }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
