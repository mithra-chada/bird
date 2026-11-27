import type { Metadata } from "next";
import "./globals.css";
import { SITE_ASSETS } from "@/data/vantara";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://vantara.in"),
  title: {
    default: "Global Wildlife Rescue and Conservation Centre in Jamnagar | Vantara",
    template: "%s | Vantara",
  },
  description:
    "Vantara is an initiative in Jamnagar, India, advancing the frontier of wildlife rescue, medical treatment, rehabilitation, and global conservation.",
  openGraph: {
    title: "Global Wildlife Rescue and Conservation Centre in Jamnagar | Vantara",
    description:
      "Every Life Matters. Advancing the frontier of wildlife rescue, rehabilitation, and conservation.",
    images: [{ url: SITE_ASSETS.ogImage, width: 1200, height: 630, alt: "Vantara Wildlife Sanctuary" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Global Wildlife Rescue and Conservation Centre in Jamnagar | Vantara",
    images: [SITE_ASSETS.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-[#FBF8F2] text-[#1E1916] antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
