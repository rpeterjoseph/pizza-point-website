import type { Metadata } from "next";
import { Fraunces, Barlow_Condensed, Barlow } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import StickyOrderBar from "@/components/StickyOrderBar";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
  weight: ["600", "700", "800"],
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  variable: "--font-barlow",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "Restaurant"],
      "@id": "https://pizzapoint1967.com/#business",
      name: "Pizza Point",
      description:
        "Classic retro pizza shop established in 1967 in Coshocton, Ohio. Same recipe. Same point.",
      url: "https://pizzapoint1967.com",
      telephone: "+17406223157",
      image: "https://pizzapoint1967.com/og-image.jpg",
      logo: "https://pizzapoint1967.com/logo.png",
      priceRange: "$",
      servesCuisine: ["Pizza", "Italian-American"],
      currenciesAccepted: "USD",
      paymentAccepted: "Cash, Credit Card",
      hasMenu: "https://pizzapoint1967.com/menu",
      foundingDate: "1967",
      address: {
        "@type": "PostalAddress",
        streetAddress: "301 Walnut St",
        addressLocality: "Coshocton",
        addressRegion: "OH",
        postalCode: "43812",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 40.2753,
        longitude: -81.8596,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "11:00",
          closes: "21:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Friday", "Saturday"],
          opens: "11:00",
          closes: "22:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Sunday"],
          opens: "12:00",
          closes: "20:00",
        },
      ],
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Takeout", value: true },
        { "@type": "LocationFeatureSpecification", name: "Delivery", value: true },
        { "@type": "LocationFeatureSpecification", name: "Dine-In", value: true },
      ],
      areaServed: ["Coshocton", "Dresden", "Roscoe Village", "Warsaw"],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://pizzapoint1967.com"),
  title: {
    template: "%s — Pizza Point",
    default: "Pizza Point — Retro Pizza in Coshocton, OH Since 1967",
  },
  description:
    "Pizza Point has been serving classic, fresh pizza in Coshocton, Ohio since 1967. Same recipe. Same point. Call (740) 622-3157 for carryout and delivery.",
  keywords: [
    "pizza Coshocton Ohio",
    "Pizza Point Coshocton",
    "retro pizza Ohio",
    "pizza delivery Coshocton",
    "old school pizza Ohio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pizzapoint1967.com",
    siteName: "Pizza Point",
    title: "Pizza Point — Retro Pizza in Coshocton, OH Since 1967",
    description:
      "Classic pizza done right since 1967. Serving Coshocton, Ohio for over half a century.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Pizza Point — Est. 1967" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pizza Point — Pizza Done Right Since 1967",
    description: "Classic retro pizza in Coshocton, Ohio. Same recipe. Same point.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${barlowCondensed.variable} ${barlow.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyOrderBar />
      </body>
    </html>
  );
}
