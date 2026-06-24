import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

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
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
