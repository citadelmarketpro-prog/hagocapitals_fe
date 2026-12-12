import type { Metadata } from "next";
import MarketPage from "@/components/markets/MarketPage";

export const metadata: Metadata = {
  title: "Currencies",
  description: "Trade 50+ currency pairs 24/5 on HagosCapital, from EUR/USD to emerging markets. Spreads from 1 pip, no commission and forex Leaders to copy.",
  openGraph: {
    title: "Trade currencies with HagosCapital",
    description: "50+ currency pairs, 24/5, with no commission.",
    url: "https://hagoscapital.com/markets/currencies",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "HagosCapital — Copy Trading Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trade currencies with HagosCapital",
    description: "50+ currency pairs, 24/5, with no commission.",
    images: ["/opengraph-image.png"],
  },
};

export default function Page() {
  return <MarketPage market="currencies" />;
}
