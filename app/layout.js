import { DM_Sans, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const displayFont = Manrope({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://skylarksolutions.com"),
  title: { default: "Skylark General Solutions", template: "%s | Skylark General Solutions" },
  description: "Professional solutions in telecommunications, trade, agriculture, logistics, travel, and digital assets.",
  keywords: ["Skylark General Solutions", "telecommunications", "international trade", "agriculture", "logistics", "travel agency", "digital assets", "Nigeria"],
  openGraph: { title: "Skylark General Solutions", description: "Innovative solutions across multiple industries.", type: "website", locale: "en_NG" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable} font-sans`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
