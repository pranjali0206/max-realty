import type { Metadata, Viewport } from "next";
import { Dancing_Script, Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { EnquiryProvider } from "@/components/layout/Enquiry";
import { site } from "@/data/site";
import "./globals.css";

// Plus Jakarta Sans as a single variable file covers 400–800 with one request.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: "600", variable: "--font-devanagari", display: "swap" });
// Only used for the "Realty" wordmark until the official logo SVG is dropped in.
const script = Dancing_Script({ subsets: ["latin"], weight: "700", variable: "--font-script-face", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url), // [CONFIRM DOMAIN] in src/data/site.ts
  title: { default: "Max Realty · Verified projects in Indore since 2014", template: "%s · Max Realty Indore" },
  description:
    "Plots, villas, apartments and commercial spaces from established developers in Indore. Verified projects, honest advice and one advisor from first visit to registry.",
  openGraph: { type: "website", locale: "en_IN", siteName: "Max Realty" },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${devanagari.variable} ${script.variable}`}>
      <body className="min-h-dvh overflow-x-clip">
        <MotionConfig reducedMotion="user">
          <EnquiryProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <FloatingActions />
          </EnquiryProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
