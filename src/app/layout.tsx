import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "CrimeVision AI — Karnataka State Police Intelligence Platform",
  description: "AI-Driven Crime Analytics & Visualization Platform for Karnataka State Police. Transform fragmented crime records into actionable intelligence using AI/ML, geospatial analytics, and predictive policing.",
  keywords: ["crime analytics", "Karnataka police", "AI", "predictive policing", "crime intelligence"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground font-sans`}>
        {children}
      </body>
    </html>
  );
}
