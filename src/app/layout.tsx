import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { personal } from "@/data/personal";
import { social } from "@/data/social";
import "./globals.css";

const display = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });
const sans = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], display: "swap" });

const title = "Nirav Korat | AI, Finance & Technology";
const description =
  "Explore the portfolio of Nirav Korat, a B.Tech ICT student interested in Artificial Intelligence, Finance, Data Science and modern technology products.";

export const metadata: Metadata = {
  metadataBase: new URL(personal.siteUrl),
  title: { default: title, template: "%s | Nirav Korat" },
  description,
  applicationName: "Nirav Korat Portfolio",
  authors: [{ name: personal.name, url: social.github }],
  creator: personal.name,
  keywords: [
    "Nirav Korat",
    "portfolio",
    "AI",
    "machine learning",
    "finance",
    "fintech",
    "data science",
    "B.Tech ICT",
    "Next.js",
    "India",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Nirav Korat",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080A10",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  url: personal.siteUrl,
  jobTitle: "B.Tech ICT Student",
  description,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  knowsAbout: ["Artificial Intelligence", "Machine Learning", "Finance", "Data Science", "Software Development"],
  sameAs: [social.github, social.linkedin, social.instagram].filter(Boolean),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-dvh">
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
