import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "LaunchFrame — every launch image, from one config",
  description:
    "Generate Open Graph, X, LinkedIn, GitHub, Product Hunt, README and story images from one brand config. Live studio + drop-in Next.js ImageResponse routes.",
  openGraph: {
    title: "LaunchFrame — every launch image, from one config",
    description: "8 templates × 8 formats. Live studio, PNG/ZIP export, drop-in Next.js routes. One-time $15.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-ink font-sans text-fg">{children}</body>
    </html>
  );
}
