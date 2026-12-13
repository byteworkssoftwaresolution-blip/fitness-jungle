import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteConfig = {
  name: "Fitness Jungle",
  tagline: "Train Wild. Live Strong.",
  description:
    "Fitness Jungle is Panipat's premium gym — strength training, functional fitness, and a café that fuels the work. Rated 5.0 by members.",
  url: SITE_URL,
  locale: "en_IN",
  themeColor: "#050d08",
  ogImage: `${SITE_URL}/og.jpg`,
  address: {
    street: "1st Floor, Shopping Center, 37-38, Sector-12, Huda",
    city: "Panipat",
    region: "Haryana",
    postalCode: "132103",
    country: "IN",
  },
  geo: {
    latitude: 29.3909,
    longitude: 76.9635,
  },
  phone: "",
  email: "hello@fitnessjungle.com",
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "05:00",
      closes: "22:30",
    },
  ],
} as const;

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Fitness Jungle",
    "gym Panipat",
    "gym in Panipat",
    "fitness Panipat",
    "gym cafe Panipat",
    "strength training Panipat",
    "functional fitness",
    "personal trainer Panipat",
    "healthy cafe",
    "protein shakes",
    "gym membership Panipat",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: { canonical: siteConfig.url },
};

export function gymJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["HealthClub", "LocalBusiness"],
    "@id": `${siteConfig.url}#gym`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: siteConfig.ogImage,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    openingHoursSpecification: siteConfig.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
  };
}

export function cafeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${siteConfig.url}#cafe`,
    name: `${siteConfig.name} Café`,
    description: `Healthy café inside ${siteConfig.name}. Protein shakes, cold brew, clean meals.`,
    url: `${siteConfig.url}/cafe`,
    telephone: siteConfig.phone,
    priceRange: "₹₹",
    servesCuisine: ["Healthy", "Protein", "Beverages"],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
  };
}