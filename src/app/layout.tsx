import type { Metadata, Viewport } from "next";
import { Newsreader, Geist, Noto_Serif_Telugu } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const serif = Newsreader({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Geist({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-sans", display: "swap" });
const telugu = Noto_Serif_Telugu({ subsets: ["telugu"], weight: ["400"], variable: "--font-telugu", display: "swap" });

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://manjira-sanctuary.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Manjira · Where the water remembers the wings", template: "%s · Manjira Bird Sanctuary" },
  description:
    "Manjeera Wildlife Sanctuary, Telangana: 202 bird species on one reservoir 50 km from Hyderabad. Real footage, 40 bird profiles, where the migrants come from, and how to visit with care.",
  keywords: ["Manjeera Wildlife Sanctuary", "Manjira", "Singur", "birdwatching Telangana", "Sangareddy", "migratory birds", "painted stork"],
  openGraph: {
    title: "Manjira · Where the water remembers the wings",
    description: "Birds, migration and the wetland of Manjeera, Telangana.",
    type: "website",
    images: [{ url: "/media/video/flock-hokersar-poster.jpg", width: 1920, height: 1080, alt: "A flock of birds over a wetland at sunrise" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f7f3ea", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${telugu.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SmoothScroll />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
