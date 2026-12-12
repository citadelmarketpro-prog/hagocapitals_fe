"use client";

/**
 * Small icon tiles that drift gently around an image (the commodities
 * section). Purely decorative — hidden from assistive tech and from the
 * site scroll-reveal (data-no-reveal), since they have their own motion.
 */

import { m, useReducedMotion } from "framer-motion";
import { Coins, Droplet, Flame, Fuel, Gem, Leaf, Wheat, Coffee } from "lucide-react";

const TILES = [
  { Icon: Gem,     top: "-6%",  left: "14%",  bg: "#f3f4f6", fg: "#6b7280", d: 0 },
  { Icon: Coffee,  top: "-8%",  left: "78%",  bg: "#f3e3d3", fg: "#8b5a2b", d: 0.6 },
  { Icon: Fuel,    top: "14%",  left: "-5%",  bg: "#fde2e2", fg: "#dc2626", d: 1.2 },
  { Icon: Leaf,    top: "8%",   left: "92%",  bg: "#dcfce7", fg: "#15803d", d: 0.3 },
  { Icon: Wheat,   top: "42%",  left: "8%",   bg: "#fdf0d5", fg: "#b7791f", d: 0.9 },
  { Icon: Flame,   top: "88%",  left: "20%",  bg: "#dbeafe", fg: "#2563eb", d: 1.5 },
  { Icon: Coins,   top: "66%",  left: "-6%",  bg: "#fef3c7", fg: "#d97706", d: 0.4 },
  { Icon: Droplet, top: "-7%",  left: "46%",  bg: "#fef9c3", fg: "#a16207", d: 1.1 },
  { Icon: Leaf,    top: "78%",  left: "94%",  bg: "#d9f99d", fg: "#4d7c0f", d: 0.7 },
] as const;

export default function FloatingTiles() {
  const reduce = useReducedMotion();
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden data-no-reveal>
      {TILES.map(({ Icon, top, left, bg, fg, d }, i) => (
        <m.div
          key={i}
          className="absolute w-11 h-11 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center shadow-[0_10px_24px_-10px_rgba(0,16,17,0.35)] border border-white/70"
          style={{ top, left, backgroundColor: bg, color: fg }}
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={reduce ? undefined : { duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: d }}
        >
          <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
        </m.div>
      ))}
    </div>
  );
}
