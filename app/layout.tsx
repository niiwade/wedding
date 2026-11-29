import type { Metadata, Viewport } from "next";
import { couple, dateText } from "@/lib/content";
import { sans, script, serif } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your live address so link previews show the photo.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${couple.first} & ${couple.second}`,
  description: `${couple.first} & ${couple.second} are getting married · ${dateText.long} · ${dateText.place}`,
  openGraph: {
    title: `${couple.first} & ${couple.second} are getting married`,
    description: `${dateText.long} · ${dateText.place}`,
    images: ["/images/hero.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fcf8f1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
