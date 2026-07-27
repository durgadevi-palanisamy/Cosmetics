import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VELORA — Colour, with conviction",
  description: "High-performance lipstick and modern colour essentials with uncompromising pigment and sensorial comfort.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "VELORA — Colour, with conviction",
    description: "Modern colour essentials. Uncompromising pigment. Weightless comfort.",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Velora luxury lipstick collection" }],
  },
  twitter: { card: "summary_large_image", title: "VELORA — Colour, with conviction", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
