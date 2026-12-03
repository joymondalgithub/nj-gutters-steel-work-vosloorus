import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { LanguageProvider } from "@/context/LanguageContext";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { SITE_INFO } from "@/data/siteData";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nj-gutters-steel-work.netlify.app"),
  title: {
    default: `${SITE_INFO.name} | Gutters, Paving & Steel Services in Vosloorus`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description:
    "N.J Gutters and steel work — Expert Gutters, Steel Fabrication & Property Maintenance in Vosloorus (and surrounding areas). Specializing in Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum door, Baglars, Gates motors installation, and Gates installation. Call 0685330689 for a free quote.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/images/og-logo.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://nj-gutters-steel-work.netlify.app",
    siteName: SITE_INFO.name,
    title: `${SITE_INFO.name} | Gutters, Paving & Steel Services in Vosloorus`,
    description:
      "Expert Gutters, Steel Fabrication & Property Maintenance in Vosloorus: Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum door, Baglars, Gates motors & Gates installation. Call 0685330689.",
    images: [
      {
        url: "/images/og-logo.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "N.J Gutters and steel work — Vosloorus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_INFO.name} | Gutters, Paving & Steel Services in Vosloorus`,
    description:
      "Gutters, Paving, Carports, Gamazine, Painting, Aluminum doors, Baglars, Gate motors & Gates in Vosloorus. Call 0685330689 for a free quote.",
    images: ["/images/og-logo.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE_INFO.name,
  telephone: SITE_INFO.phoneSchema,
  description:
    "Expert Gutters, Steel Fabrication & Property Maintenance in Vosloorus: Gutters, Paving, Carports, Gamazine installation, Painting, Aluminum door, Baglars, Gates motors installation, and Gates installation.",
  priceRange: "$$",
  knowsLanguage: ["English"],
  hasMap: SITE_INFO.address.googleMapsUrl,
  sameAs: [SITE_INFO.address.googleMapsUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_INFO.address.street,
    addressLocality: SITE_INFO.address.city,
    addressRegion: SITE_INFO.address.state,
    postalCode: SITE_INFO.address.postalCode,
    addressCountry: "ZA",
  },
  areaServed: [
    { "@type": "City", name: "Vosloorus", addressRegion: "Gauteng" },
    { "@type": "Place", name: "Vosloorus & Surrounding Areas" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Gutters, Steel Fabrication & Property Maintenance Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gutters" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Paving" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Carports" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gamazine installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Aluminum door" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Baglars" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gates motors installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gates installation" } },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans selection:bg-gold selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <Footer />
          <WhatsAppWidget />
          <MobileStickyBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
