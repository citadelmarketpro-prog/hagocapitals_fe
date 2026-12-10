"use client";

/**
 * Site-wide scroll reveal for the marketing pages (mounted once in the
 * (site) layout — the dashboard and auth pages have their own layouts and
 * never get it).
 *
 * The section-level <FadeUp> wrappers only fade a whole section in once its
 * top reaches the screen, so everything further down a tall section was
 * already sitting there as you scrolled. This finds the content blocks on
 * the page — headings, paragraphs, list items, images, tables, forms… — and
 * lets each one fade + rise in with Framer Motion as it scrolls into view,
 * staggered when several arrive together.
 *
 * - Only blocks *below the fold* at load are hidden, so nothing visible on
 *   first paint flashes, and the server-rendered HTML is untouched (SEO and
 *   no-JS users see everything).
 * - Re-scans on every site navigation (the layout persists between pages).
 * - Respects prefers-reduced-motion.
 * - Opt a block (and everything inside it) out with `data-no-reveal`.
 */

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { animate, inView } from "framer-motion";

const TARGETS = [
  "h1", "h2", "h3", "h4", "h5", "h6",
  "p", "li", "img", "picture", "video", "figure", "blockquote",
  "table", "form", "details", "[data-reveal]",
].join(",");

// Never animate inside these: fixed chrome (navbar, chat, cookie bar),
// dialogs, things already marked out, or CSS-animated tickers/marquees.
const EXCLUDE = [
  "header", "nav", "[role='dialog']", "[aria-hidden='true']", "[data-no-reveal]",
  ".fixed", "[class*='animate-']", "[class*='marquee']", "[class*='ticker']",
].join(",");

const EASE = [0.22, 1, 0.36, 1] as const;
const DISTANCE = 24;

export default function SiteScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let stopObserving: (() => void) | undefined;
    const raf = requestAnimationFrame(() => {
      const root = document.querySelector<HTMLElement>(".site-light-scope");
      if (!root) return;

      const all = Array.from(root.querySelectorAll<HTMLElement>(TARGETS));
      const picked = new Set<HTMLElement>();
      const fold = window.innerHeight;

      // Containers whose content overflows them — carousels, horizontal
      // scrollers, clipped mock-ups. Their content moves on its own, so
      // nothing inside them is revealed (it could sit off-screen, never
      // "scroll into view", and stay hidden).
      const overflowCache = new Map<HTMLElement, boolean>();
      const overflows = (box: HTMLElement) => {
        let v = overflowCache.get(box);
        if (v === undefined) {
          const cs = getComputedStyle(box);
          v = (cs.overflowX !== "visible" && box.scrollWidth > box.clientWidth + 1) ||
              (cs.overflowY !== "visible" && box.scrollHeight > box.clientHeight + 1);
          overflowCache.set(box, v);
        }
        return v;
      };

      for (const el of all) {
        if (el.dataset.revealed || el.closest(EXCLUDE)) continue;
        // Outermost block only: an <li> is revealed as a whole, not its <p>s too.
        let parent = el.parentElement;
        let skip = false;
        while (parent && parent !== root) {
          if (picked.has(parent) || overflows(parent)) { skip = true; break; }
          parent = parent.parentElement;
        }
        if (skip) continue;

        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;   // hidden (closed menu, tab…)
        if (rect.top < fold) continue;                         // already on screen at load
        if (rect.right < 0 || rect.left > window.innerWidth) continue; // off to the side
        if (getComputedStyle(el).transform !== "none") continue; // has its own transform

        picked.add(el);
      }
      if (!picked.size) return;

      const els = Array.from(picked);
      for (const el of els) {
        el.dataset.revealed = "pending";
        el.style.opacity = "0";
        el.style.transform = `translateY(${DISTANCE}px)`;
      }

      // Blocks that come into view in the same frame are staggered in
      // document order, so a card's heading, text and list cascade in.
      let batch: HTMLElement[] = [];
      let scheduled = false;
      const flush = () => {
        scheduled = false;
        batch.forEach((el, i) => {
          animate(
            el,
            { opacity: [0, 1], transform: [`translateY(${DISTANCE}px)`, "translateY(0px)"] },
            { duration: 0.55, delay: Math.min(i * 0.07, 0.42), ease: EASE },
          ).then(() => {
            // Hand the element back to its own CSS (hover lifts etc.).
            el.style.opacity = "";
            el.style.transform = "";
            el.dataset.revealed = "done";
          });
        });
        batch = [];
      };

      stopObserving = inView(
        els,
        (el) => {
          batch.push(el as HTMLElement);
          if (!scheduled) {
            scheduled = true;
            requestAnimationFrame(flush);
          }
          // no cleanup returned → fires once per element
        },
        { amount: 0.15 },
      );
    });

    return () => {
      cancelAnimationFrame(raf);
      stopObserving?.();
      // Anything still waiting to come in (e.g. DOM React keeps between pages)
      // goes back to normal so it can never be left invisible.
      document.querySelectorAll<HTMLElement>("[data-revealed='pending']").forEach((el) => {
        el.style.opacity = "";
        el.style.transform = "";
        delete el.dataset.revealed;
      });
    };
  }, [pathname]);

  return null;
}
