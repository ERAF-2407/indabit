import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google"; // Changed font
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://indabit.io"),
  title: {
    default: "Indabit | IT Recruiting Boutique & Software Factory",
    template: "%s | Indabit"
  },
  description: "The rhythm of talent. The logic of the bit. Connecting top-tier IT talent with traditional companies, Startups, and Big Tech.",
  keywords: ["IT Recruiting", "Software Factory", "Staff Augmentation", "Boutique Recruiting", "IT Consulting", "LatAm Talent", "Software Development"],
  authors: [{ name: "Indabit Lab" }],
  creator: "Indabit Lab",
  publisher: "Indabit Lab",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Indabit | IT Recruiting Boutique & Software Factory",
    description: "Connecting top-tier IT talent with traditional companies, Startups, and Big Tech. LatAm -> Global.",
    url: "https://indabit.io",
    siteName: "Indabit",
    images: [
      {
        url: "/og-image.png", // Ensure this exists or user provides one
        width: 1200,
        height: 630,
        alt: "Indabit - The Rhythm of Talent",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indabit | IT Recruiting Boutique & Software Factory",
    description: "The rhythm of talent. The logic of the bit.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Indabit",
  "url": "https://indabit.io",
  "logo": "https://indabit.io/logo.png",
  "sameAs": [
    "https://linkedin.com/company/indabit", // Placeholder
    "https://twitter.com/indabit" // Placeholder
  ],
  "description": "IT Recruiting Boutique & Software Factory focusing on high-tier talent and technical excellence.",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Buenos Aires",
    "addressCountry": "AR"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "sales",
    "email": "contact@indabit.io"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark scroll-smooth">
      <body
        className={`${jetbrainsMono.variable} antialiased min-h-screen bg-black text-white font-mono selection:bg-white selection:text-black`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
