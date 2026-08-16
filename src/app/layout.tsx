import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Samtal - Digital Parenting & AI-Powered Behavioral Insights",
  description: "Stop fighting about screens, start talking about them. AI-powered behavioral insights for children's screen time.",
  metadataBase: new URL("https://samtal.in"),
  openGraph: {
    title: "Samtal – Stop fighting about screens. Start talking.",
    description: "AI-powered behavioral insights for children's screen time. Join the early access waitlist.",
    url: "https://samtal.in",
    siteName: "Samtal",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "Samtal – AI-powered screen time coaching for parents",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samtal – Stop fighting about screens. Start talking.",
    description: "AI-powered behavioral insights for children's screen time. Join the early access waitlist.",
    images: ["/api/og"],
    site: "@samtal_app",
    creator: "@samtal_app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
