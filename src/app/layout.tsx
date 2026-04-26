import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-inter",
});

const editorialNew = localFont({
  display: "swap",
  src: "./fonts/EditorialNew-Regular.otf",
  variable: "--font-editorial-new",
});

const greatVibes = localFont({
  display: "swap",
  src: "./fonts/GreatVibes-Regular.ttf",
  variable: "--font-great-vibes",
});

const mondwest = localFont({
  display: "swap",
  src: "./fonts/Mondwest-Regular.otf",
  variable: "--font-mondwest",
});

export const metadata: Metadata = {
  title: "Sebastian Engelbreth - Student Full Stack Web Developer",
  description: "Portfolio",
};

const fontVars = [editorialNew.variable, greatVibes.variable, inter.variable, mondwest.variable].join(" ");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVars} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
