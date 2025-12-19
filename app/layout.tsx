import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Banner from "./components/Banner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sell Your Startup",
  description:
    "startup, sell your startup, business, entrepreneurship, Sell-Side M&A, M&A, M&A strategy",
  openGraph: {
    title: "Sell Your Startup",
    description:
      "startup, sell your startup, business, entrepreneurship, Sell-Side M&A, M&A, M&A strategy",
    url: "https://sellyourstartup.com/",
    images: [
      {
        url: "/empower.png",
        width: 1200,
        height: 630,
        alt: "Empower Graphic",
      },
    ],
  },
  alternates: {
    canonical: "https://sellyourstartup.com/",
  },
};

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
        <Banner />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
