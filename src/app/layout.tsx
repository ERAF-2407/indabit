import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google"; // Changed font
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Indabit | IT Recruiting Boutique & Software Factory",
  description: "The rhythm of talent. The logic of the bit. Connecting top-tier IT talent with traditional companies, Startups, and Big Tech.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${jetbrainsMono.variable} antialiased min-h-screen bg-black text-white font-mono selection:bg-white selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
