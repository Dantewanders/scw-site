import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import { BASE_URL, LIVE, site } from "@/lib/site";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["opsz", "SOFT"] });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: "Seaside Counseling & Wellness | Therapy in Mount Pleasant, SC", template: "%s | Seaside Counseling & Wellness" },
  description: "Therapy and medication management in Mount Pleasant, SC and online across South Carolina. Individual, couples, family and child therapy. Most major insurance accepted.",
  openGraph: { siteName: site.name, type: "website", locale: "en_US", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }] },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  robots: LIVE ? { index: true, follow: true } : { index: false, follow: false },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "LocalBusiness"],
  name: site.name,
  url: BASE_URL,
  telephone: "+1-854-205-0552",
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.locality, addressRegion: site.region, postalCode: site.zip, addressCountry: "US" },
  areaServed: { "@type": "State", name: "South Carolina" },
  medicalSpecialty: "Psychiatric",
  sameAs: [site.facebook, site.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${instrument.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-shell">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
