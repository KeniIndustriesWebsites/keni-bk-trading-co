import type { Metadata } from "next";
import { Merriweather, Space_Grotesk } from "next/font/google";
import { ScrollReveal } from "./components/ScrollReveal";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "BK Trading Co | Die Casting and Forging Machinery Traders in Haryana",
  description:
    "BK Trading Co is a die casting and forging machinery trading company based in Karnal, Haryana, offering sourcing support, machine selection, and after-sales coordination for industrial buyers.",
  keywords: [
    "BK Trading Co",
    "die casting machinery trader",
    "forging machinery trader",
    "industrial machinery suppliers Haryana",
    "Karnal machinery trading",
  ],
  applicationName: "BK Trading Co",
  creator: "BK Trading Co",
  publisher: "BK Trading Co",
  category: "Industrial Machinery Trading",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "BK Trading Co | Die Casting and Forging Machinery Traders",
    description:
      "Trusted trading partner for die casting and forging machinery with sourcing and after-sales support from Karnal, Haryana.",
    siteName: "BK Trading Co",
    type: "website",
    images: [
      {
        url: "/bk.png",
        width: 1562,
        height: 1128,
        alt: "BK Trading Co logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BK Trading Co | Die Casting and Forging Machinery Traders",
    description:
      "Industrial machinery trading partner for die casting and forging operations.",
    images: ["/bk.png"],
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    shortcut: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${merriweather.variable}`}>
      <body className="site-body">
        <ScrollReveal />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
