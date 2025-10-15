import type { Metadata } from "next";
import { Azeret_Mono, Mona_Sans } from "next/font/google";
import "./globals.css";

const azeretMono = Azeret_Mono({
  subsets: ["latin"],
  variable: "--font-azeret-mono",
  display: "swap",
});

const monaSans = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-mona-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saad Ali | Modern Web Developer",
  description:
    "Modern portfolio showcasing innovative web development and digital solutions.",
  keywords: [
    "web developer",
    "frontend",
    "react",
    "nextjs",
    "modern design",
    "portfolio",
  ],
  authors: [{ name: "Saad Ali" }],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${monaSans.variable} ${azeretMono.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
