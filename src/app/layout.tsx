import type { Metadata } from "next";
import "./globals.css";
import { Pacifico, Oxanium } from 'next/font/google'

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Script from 'next/script';
import Analytics from './analytics/analytics'; // ajuste o path se necessário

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
  title: "SaaS or Not - guess startup ideas",
  description: "SaaS or Not is a fast-paced, addictive game where you guess which startup ideas turned into real SaaS success stories — and which ones crashed and burned test your instincts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang="en" >
      <head>
        <meta name="color-scheme" content="light" />
      </head>
      <body
        className={`${pacifico.variable} ${oxanium.variable} antialiased`}
      >
        <Navbar />
        {/* Google Analytics Scripts */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
        <Analytics />
        {children}
        <Footer />
      </body>
    </html>
  );
}
