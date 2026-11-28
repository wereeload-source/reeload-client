import type { Metadata } from "next";

// Download links are private: keep them out of search engines and out of the Referer header.
export const metadata: Metadata = { title: "Your reels · Reeload", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default function DownloadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
