import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { profile, seo, siteUrl } from "@/lib/content";
import "./globals.css";

// Only the weights the pages actually use.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seo.title,
    template: `%s | ${profile.name}`,
  },
  description: seo.description,
  // Resolves against metadataBase to the www URL the apex domain redirects to.
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: profile.name,
    title: seo.openGraphTitle,
    description: seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.openGraphTitle,
    description: seo.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
