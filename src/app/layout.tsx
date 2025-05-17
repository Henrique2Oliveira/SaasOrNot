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
  description:
    "Startup or Flop is a fast-paced, addictive game where you guess which startup ideas turned into real SaaS success stories — and which ones crashed and burned. Test your instincts.",
  openGraph: {
    title: "Startup or Flop - guess startup ideas",
    description:
      "Startup or Flop is a fast-paced, addictive game where you guess which startup ideas turned into real SaaS success stories — and which ones crashed and burned. Test your instincts.",
    url: "https://www.startuporflop.com",
    type: "website",
    images: [
      {
        url: "https://opengraph.b-cdn.net/production/images/47cac939-80e7-4cac-891e-103631ea7aaa.png?token=iuOOPyQAUmu6zkmUVYmtrUqeGjYTuIZ4NAB3VP-nXw0&height=197&width=500&expires=33283479945",
        width: 500,
        height: 197,
        alt: "Startup or Flop preview image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Startup or Flop - guess startup ideas",
    description:
      "Startup or Flop is a fast-paced, addictive game where you guess which startup ideas turned into real SaaS success stories — and which ones crashed and burned. Test your instincts.",
    images: [
      "https://opengraph.b-cdn.net/production/images/47cac939-80e7-4cac-891e-103631ea7aaa.png?token=iuOOPyQAUmu6zkmUVYmtrUqeGjYTuIZ4NAB3VP-nXw0&height=197&width=500&expires=33283479945",
    ],
  },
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
