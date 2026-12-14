import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BotIdClient } from "botid/client";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import PageViewTracker from "@/components/PageViewTracker";
import { StructuredData } from "@/components/StructuredData";
import WordPressWaitlistRoot from "@/components/WordPressWaitlistRoot";
import { defaultMetadata } from "@/lib/metadata";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  ...defaultMetadata,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const protectedRoutes = [
    { path: "/api/contact", method: "POST" as const },
    { path: "/api/wordpress-waitlist", method: "POST" as const },
  ];

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <BotIdClient protect={protectedRoutes} />
        <GoogleAnalytics />
        <StructuredData />
        <PageViewTracker />
        {children}
        <WordPressWaitlistRoot />
      </body>
    </html>
  );
}
