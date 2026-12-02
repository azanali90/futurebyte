import "./globals.css";
import Script from "next/script";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
  },
  other: {
    "google-site-verification":
      "xb7mYnP9nMIi0xGJbFxeJNUpmhxXKvAYxk8tUbzfrq0",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        {/* Ahrefs Web Analytics */}
        <Script
          id="ahrefs-analytics"
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="kAT1TTw0fBAjeBLUiCvAuA"
          strategy="afterInteractive"
        />

        <Header />
        <main>{children}</main>
        <Footer />

      </body>
    </html>
  );
}
