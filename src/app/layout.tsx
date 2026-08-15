import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import GlobalDecorWrapper from "@/components/GlobalDecorWrapper";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kesar & Co. | Premium Dry Fruits, Nuts & Artisanal Blends",
  description: "Experience the rich heritage and finest quality of hand-picked dry fruits, organic nuts, and saffron-infused delicacies from Kesar & Co. Farm-to-pack freshness.",
  keywords: ["dry fruits", "premium nuts", "saffron almonds", "cashews", "pistachios", "luxury gifts", "organic dry fruits", "Kesar and Co"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-bg text-brand-primary font-sans selection:bg-brand-secondary selection:text-brand-bg relative">
        {/* Subtle high-end paper texture overlay */}
        <div className="paper-grain" />
        <div className="global-decor-fallback" aria-hidden="true">
          <span className="global-decor-shape global-decor-shape-cashew" />
          <span className="global-decor-shape global-decor-shape-almond" />
          <span className="global-decor-shape global-decor-shape-leaf" />
        </div>
        <GlobalDecorWrapper />
        {children}
      </body>
    </html>
  );
}
