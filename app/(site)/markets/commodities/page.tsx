import type { Metadata } from "next";
import MarketPage from "@/components/markets/MarketPage";

export const metadata: Metadata = {
  title: "Commodities",
  description: "Trade gold, oil, silver, natural gas and agricultural markets on HagosCapital. Tight spreads, no commission and commodity Leaders to copy.",
  openGraph: {
    title: "Trade commodities with HagosCapital",
    description: "Gold, oil, silver and more, with no commission.",
    url: "https://hagoscapital.com/markets/commodities",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "HagosCapital — Copy Trading Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trade commodities with HagosCapital",
    description: "Gold, oil, silver and more, with no commission.",
    images: ["/opengraph-image.png"],
  },
};

export default function Page() {
  return <MarketPage market="commodities" />;
}
