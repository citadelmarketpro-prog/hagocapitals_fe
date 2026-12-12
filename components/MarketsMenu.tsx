"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { m, AnimatePresence } from "framer-motion";
import {
  ArrowLeftRight, Award, BarChart3, Bitcoin, ChevronDown, Flame, Layers, LineChart, PieChart, UsersRound,
  type LucideIcon,
} from "lucide-react";

type NavLinkItem = { href: string; key: string; Icon: LucideIcon };

export const MARKET_LINKS: NavLinkItem[] = [
  { href: "/markets/stocks",      key: "marketStocks",      Icon: BarChart3 },
  { href: "/markets/crypto",      key: "marketCrypto",      Icon: Bitcoin },
  { href: "/markets/etfs",        key: "marketEtfs",        Icon: Layers },
  { href: "/markets/indices",     key: "marketIndices",     Icon: LineChart },
  { href: "/markets/commodities", key: "marketCommodities", Icon: Flame },
  { href: "/markets/currencies",  key: "marketCurrencies",  Icon: ArrowLeftRight },
];

export const WHY_LINKS: NavLinkItem[] = [
  { href: "/copy-trading",    key: "whyTrader",       Icon: UsersRound },
  { href: "/smart-portfolio", key: "whySmartPortfolios",  Icon: PieChart },
  { href: "/pro-investor",    key: "whyProInvestor",      Icon: Award },
];

/** Desktop dropdown — opens on hover, click or keyboard focus. */
function NavDropdown({ labelKey, links, width = 280 }: { labelKey: string; links: NavLinkItem[]; width?: number }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const enter = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpen(true); };
  const leave = () => { closeTimer.current = setTimeout(() => setOpen(false), 120); };
  const active = links.some(({ href }) => pathname === href || pathname?.startsWith(href + "/"));

  return (
    <div ref={ref} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`inline-flex items-center gap-1 text-[14px] 2xl:text-[15px] font-medium transition-colors whitespace-nowrap ${
          active || open ? "text-[#001011]" : "text-[#444444] hover:text-[#001011]"
        }`}
      >
        {t(labelKey)}
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-5 z-50"
          >
            <div style={{ width }} className="rounded-2xl bg-white border border-[#e5e5e5] shadow-[0_24px_60px_-20px_rgba(0,16,17,0.35)] p-2">
              <p className="px-3 pt-2 pb-2 text-[11px] font-bold tracking-[0.14em] uppercase text-[#06811d]">{t(labelKey)}</p>
              {links.map(({ href, key, Icon }) => {
                const current = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors ${
                      current ? "bg-[#eaf5f0] text-[#06811d]" : "text-[#001011] hover:bg-[#f4f8f6]"
                    }`}
                  >
                    <span className="w-9 h-9 rounded-lg bg-[#eaf5f0] text-[#06811d] flex items-center justify-center">
                      <Icon className="w-[18px] h-[18px]" />
                    </span>
                    {t(key)}
                  </Link>
                );
              })}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Mobile drawer section — tap the label to reveal the list. */
function NavAccordion({ labelKey, links, onNavigate, columns = 2 }: { labelKey: string; links: NavLinkItem[]; onNavigate: () => void; columns?: 1 | 2 }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#f0f0f0]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-3 text-[14px] font-medium text-[#001011]"
      >
        {t(labelKey)}
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className={`pb-3 pl-1 grid gap-1 ${columns === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
              {links.map(({ href, key, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={onNavigate}
                  className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-[14px] text-[#333333] hover:bg-[#f4f8f6]"
                >
                  <Icon className="w-4 h-4 text-[#06811d]" />
                  {t(key)}
                </Link>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MarketsDropdown() {
  return <NavDropdown labelKey="markets" links={MARKET_LINKS} />;
}

export function MarketsAccordion({ onNavigate }: { onNavigate: () => void }) {
  return <NavAccordion labelKey="markets" links={MARKET_LINKS} onNavigate={onNavigate} />;
}

export function WhyDropdown() {
  return <NavDropdown labelKey="whyUs" links={WHY_LINKS} width={260} />;
}

export function WhyAccordion({ onNavigate }: { onNavigate: () => void }) {
  return <NavAccordion labelKey="whyUs" links={WHY_LINKS} onNavigate={onNavigate} columns={1} />;
}
