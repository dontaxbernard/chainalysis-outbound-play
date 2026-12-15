import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chainalysis outbound play: stablecoin compliance, US Tier 1",
  description: "Signal-based account list with source, confidence and recommended action.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-white text-zinc-900">{children}</body>
    </html>
  );
}
