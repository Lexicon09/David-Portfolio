import type { Metadata, Viewport } from "next";
import { Geist, Fraunces } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Ogunsami David — Sales Operator, Business Growth Strategist & Investment Facilitator",
  description:
    "Helping businesses build predictable revenue, and connecting Web3 founders with capital built on trust.",
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} antialiased`}
    >
      <body className="min-h-dvh bg-ink font-sans text-paper">{children}</body>
    </html>
  );
}
