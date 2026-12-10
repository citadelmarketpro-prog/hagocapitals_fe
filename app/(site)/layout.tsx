import type { Metadata } from "next";
import MotionProvider from "@/components/MotionProvider";
import SiteScrollReveal from "@/components/SiteScrollReveal";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "HagosCapital",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "HagosCapital — Copy Trading Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
  },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      {/* Marketing pages are light-mode only — see `.site-light-scope`
          in globals.css, which re-pins the CSS tokens a couple of shared
          pieces (.btn-fx-*, .hero-badge) still read, in case dark mode
          was toggled on the dashboard earlier in the session. */}
      <div className="site-light-scope">{children}</div>
      <SiteScrollReveal />
    </MotionProvider>
  );
}
