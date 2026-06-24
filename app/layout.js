import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://skylarksolutions.com"),
  title: { default: "Skylark General Solutions", template: "%s | Skylark General Solutions" },
  description: "Skylark General Solutions provides phones and gadgets, internet connectivity, IT support, and agricultural services in Nigeria.",
  keywords: ["Skylark General Solutions", "phones and gadgets", "Starlink internet", "WiFi installation", "IT services", "agriculture", "Kano", "Nigeria"],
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
