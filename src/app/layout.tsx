import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import { Tracking } from "@/components/analytics/tracking";
import { SiteShell } from "@/components/layout/site-shell";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Xiang Gao — Portfolio",
  description: "Personal website and case studies by Xiang Gao.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${ebGaramond.variable} antialiased`} style={{ fontFamily: "var(--font-eb-garamond)" }}>
        <Tracking />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
