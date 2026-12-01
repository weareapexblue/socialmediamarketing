import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";

import "@/app/globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buildPageMetadata } from "@/lib/metadata";

const heading = Baloo_2({
  subsets: ["latin"],
  variable: "--font-heading"
});

const body = Nunito({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = buildPageMetadata({
  title: "Maryland Social Media Management | SocialMediaMarketing.VIP",
  description:
    "Warm, practical social media management for Maryland local businesses. Real people manage your posts, comments, and DMs with support from smart tools.",
  path: "/",
  keywords: [
    "Maryland social media management",
    "social media for local business",
    "Facebook and Instagram management",
    "small business social media support"
  ]
});

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#1d73c8"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="font-body">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-ocean">Skip to main content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
