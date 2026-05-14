import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Skagerak Crossing Planner",
  description: "Premium offshore passage planning for the Skagerak. Sail with confidence.",
  keywords: ["sailing", "passage planning", "Skagerak", "weather", "maritime"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} style={{ colorScheme: "dark" }}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
