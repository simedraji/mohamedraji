import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "mohamed-raji.com";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const siteUrl = `${protocol}://${host}`;
  const title = "Mohamed Raji — AI Automation & Digital Business";
  const description = "Mohamed Raji helps ambitious people build intelligent systems and sharper online businesses.";

  return {
    title,
    description,
    openGraph: { title, description, url: siteUrl, images: [{ url: `${siteUrl}/og.png`, width: 1600, height: 900, alt: "Mohamed Raji — AI Automation & Agentic Coding" }] },
    twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}/og.png`] },
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
