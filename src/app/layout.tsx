import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Italiana } from "next/font/google";
import { Providers } from "@/components/auth/providers";
import "./globals.css";

// The design's typefaces: Inter for text, Geist Mono for IDs, times and money, Italiana for the wordmark.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500"] });
const italiana = Italiana({ variable: "--font-italiana", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Reeload",
  description: "Reel-shoot operations: sales, scheduling, check-in, uploads and payments.",
  // Tab and home-screen icons are the files app/favicon.ico, app/icon.png and app/apple-icon.png: the logo's O.
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Reeload", statusBarStyle: "black" },
};

export const viewport: Viewport = { themeColor: "#142450", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className="light" data-theme="light">
      <body className={`${inter.variable} ${mono.variable} ${italiana.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
