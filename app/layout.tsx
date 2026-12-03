import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { profile, seo, siteUrl } from "@/lib/content";
import "./globals.css";

// Only the weights the page actually uses.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  // Resolves against metadataBase to the www URL the apex domain redirects to.
  // Next strips the trailing slash here; an empty path and "/" are the same
  // resource, so this matches the sitemap entry.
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
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
