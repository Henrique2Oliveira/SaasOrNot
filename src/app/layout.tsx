import type { Metadata } from "next";
import "./globals.css";
import { Pacifico, Oxanium } from 'next/font/google'

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import { Analytics } from "@vercel/analytics/react"
import { GoogleAnalytics } from '@next/third-parties/google'

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400', // Pacifico only has 400
  variable: '--font-pacifico', // optional for using CSS variables
})

const oxanium = Oxanium({
  subsets: ['latin'],
  weight: ['400', '700'], // Choose weights you need
  variable: '--font-oxanium',
})

export const metadata: Metadata = {
  title: "Startup or Flop - guess startup ideas",
  description: "Startup or Flop  is a fast-paced, addictive game where you guess which startup ideas turned into real SaaS success stories — and which ones crashed and burned test your instincts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en" >
      <head>
        <meta name="color-scheme" content="light" />
      </head>
      <body
        className={`${pacifico.variable} ${oxanium.variable} antialiased`}
      >
        <Navbar />
        <Analytics />
        <GoogleAnalytics gaId="G-8MN2QNM2YX" />
        {children}
        <Footer />
      </body>
    </html>
  );
}
