"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { m, AnimatePresence } from "framer-motion";
import { MotionButton, ICON_BTN_TAP, ICON_BTN_SPRING } from "@/components/ScrollReveal";
import LangSwitcher from "@/components/LangSwitcher";
import { MarketsDropdown, MarketsAccordion, WhyDropdown, WhyAccordion } from "@/components/MarketsMenu";

const EASE = [0.22, 1, 0.36, 1] as const;

// useLayoutEffect on the client (measure before paint), useEffect during SSR.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface NavbarProps {
  /** Mobile/tablet bar (logo + hamburger) starts transparent over a dark
   *  hero and turns solid white once the page scrolls past it. Desktop
   *  nav is unaffected — always the normal solid sticky bar. */
  transparent?: boolean;
}

export default function Navbar({ transparent = false }: NavbarProps) {
  const t = useTranslations("nav");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!transparent) return;
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  /* The desktop links only show when they genuinely fit between the logo
     and the action buttons. Long translations (or narrow xl screens) fall
     back to the hamburger instead of overlapping the buttons. */
  const [compact, setCompact] = useState(false);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const measure = () => {
      const links = linksRef.current, logo = logoRef.current, actions = actionsRef.current;
      if (!links || !logo || !actions || links.offsetParent === null) return; // hidden below xl
      const room = actions.getBoundingClientRect().left - logo.getBoundingClientRect().right;
      setCompact(links.scrollWidth + 48 > room);
    };
    measure();
    const ro = new ResizeObserver(measure);
    [linksRef.current, actionsRef.current, document.documentElement].forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, []);

  const isOverlay = transparent && !scrolled && !mobileOpen;

  return (
    <m.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`fixed lg:sticky top-0 z-50 w-full transition-colors duration-300 lg:bg-white lg:border-b lg:border-[#e5e5e5] ${
        isOverlay ? "bg-transparent border-transparent" : "bg-white border-b border-[#e5e5e5]"
      }`}
    >
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[80px] h-[70px] lg:h-[80px] xl:px-12 min-[1680px]:px-[80px] flex items-center justify-between">

        {/* ── Logo ── */}
        <Link ref={logoRef} href="/" className="flex items-center shrink-0">
          <Image
            src="/logos/logo_wordmark.png"
            alt="HagosCapital"
            width={1460}
            height={328}
            priority
            className={`h-9 lg:h-10 w-auto object-contain transition-all duration-300 ${
              isOverlay ? "brightness-0 invert lg:brightness-100 lg:invert-0" : ""
            }`}
          />
        </Link>

        {/* ── Desktop nav links — centered in the space between logo and actions ── */}
        <nav
          aria-hidden={compact || undefined}
          className={`hidden xl:flex flex-1 min-w-0 justify-center ${compact ? "invisible pointer-events-none" : ""}`}
        >
          <div ref={linksRef} className="flex w-max shrink-0 items-center gap-5 2xl:gap-8">
          <WhyDropdown />
          <MarketsDropdown />
          <Link
            href="/company"
            className="text-[14px] 2xl:text-[15px] font-medium text-[#444444] hover:text-[#001011] transition-colors whitespace-nowrap"
          >
            {t("aboutUs")}
          </Link>
          <Link
            href="/leader"
            className="text-[14px] 2xl:text-[15px] font-medium text-[#444444] hover:text-[#001011] transition-colors whitespace-nowrap"
          >
            {t("leader")}
          </Link>
          <Link
            href="/user-guide"
            className="text-[14px] 2xl:text-[15px] font-medium text-[#444444] hover:text-[#001011] transition-colors whitespace-nowrap"
          >
            {t("userGuide")}
          </Link>
          <Link
            href="/contact-us"
            className="text-[14px] 2xl:text-[15px] font-medium text-[#444444] hover:text-[#001011] transition-colors whitespace-nowrap"
          >
            {t("contactUs")}
          </Link>
          </div>
        </nav>

        {/* ── Right side actions ── */}
        <div ref={actionsRef} className="flex items-center gap-2.5 shrink-0">

          {/* Language switcher — always visible in the top bar so its
              dropdown never has to fight the mobile drawer's overflow-hidden
              slide animation, which was clipping it. */}
          <LangSwitcher dark={isOverlay} />

          {/* Sign In — visible md+ only */}
          <Link
            href="/sign-in"
            className="btn-fx btn-fx-ghost hidden md:inline-flex items-center justify-center h-[44px] px-4 text-[14px] font-bold border"
          >
            {t("signIn")}
          </Link>

          {/* Get Started */}
          <Link
            href="/sign-up"
            className="btn-fx btn-fx-primary hidden sm:inline-flex items-center justify-center h-8 lg:h-11 px-3.5 lg:px-6 text-[12px] lg:text-[14px] font-bold"
          >
            {t("getStarted")}
          </Link>

          {/* Hamburger — visible below lg */}
          <MotionButton
            onClick={() => setMobileOpen(!mobileOpen)}
            whileTap={ICON_BTN_TAP}
            transition={ICON_BTN_SPRING}
            className={`${compact ? "" : "xl:hidden"} flex items-center justify-center w-9 h-9 transition-colors duration-300 lg:text-[#001011] ${
              isOverlay ? "text-white" : "text-[#001011]"
            }`}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={mobileOpen ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="flex"
              >
                {mobileOpen ? <XIcon /> : <MenuIcon />}
              </m.span>
            </AnimatePresence>
          </MotionButton>
        </div>
      </div>

      {/* ── Mobile / tablet drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className={`${compact ? "" : "xl:hidden"} overflow-hidden bg-white border-t border-[#e5e5e5]`}
          >
            <div className="px-6 py-5 flex flex-col gap-1">
              <WhyAccordion onNavigate={() => setMobileOpen(false)} />
              <MarketsAccordion onNavigate={() => setMobileOpen(false)} />
              <Link
                href="/company"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[14px] font-medium text-[#001011] border-b border-[#f0f0f0]"
              >
                {t("aboutUs")}
              </Link>
              <Link
                href="/leader"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[14px] font-medium text-[#001011] border-b border-[#f0f0f0]"
              >
                {t("leader")}
              </Link>
              <Link
                href="/user-guide"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[14px] font-medium text-[#001011] border-b border-[#f0f0f0]"
              >
                {t("userGuide")}
              </Link>
              <Link
                href="/contact-us"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[14px] font-medium text-[#001011] border-b border-[#f0f0f0]"
              >
                {t("contactUs")}
              </Link>

              <div className="pt-3 flex gap-3">
                <Link
                  href="/sign-in"
                  className="btn-fx btn-fx-ghost flex-1 inline-flex items-center justify-center h-[44px] text-[14px] font-bold border"
                >
                  {t("signIn")}
                </Link>
                <Link
                  href="/sign-up"
                  className="btn-fx btn-fx-primary flex-1 inline-flex items-center justify-center h-[44px] text-[14px] font-bold"
                >
                  {t("getStarted")}
                </Link>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
}

/* ── Icons ──────────────────────────────────────────────────── */

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
