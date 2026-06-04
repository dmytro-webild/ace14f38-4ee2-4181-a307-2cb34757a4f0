import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'BETMASTER: Elite Sports Analytics & Betting Advisory',
  description: 'Unlock winning strategies with BETMASTER, the Balkan\'s top sports analytics and betting advisory. Join 15,000+ elite clients for data-driven predictions and massive payouts.',
  keywords: ["sports analytics, betting advisory, betmaster, sports predictions, VIP betting, telegram, fixed matches, high odds, Balkan, elite tipsters"],
  openGraph: {
    "title": "BETMASTER: Elite Sports Analytics & Betting Advisory",
    "description": "Unlock winning strategies with BETMASTER, the Balkan's top sports analytics and betting advisory. Join 15,000+ elite clients for data-driven predictions and massive payouts.",
    "url": "https://www.betmaster.com",
    "siteName": "BETMASTER",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/process-creating-stand-up-comedy_23-2151058853.jpg",
        "alt": "BETMASTER sports analytics dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "BETMASTER: Elite Sports Analytics & Betting Advisory",
    "description": "Unlock winning strategies with BETMASTER, the Balkan's top sports analytics and betting advisory. Join 15,000+ elite clients for data-driven predictions and massive payouts.",
    "images": [
      "http://img.b2bpic.net/free-photo/process-creating-stand-up-comedy_23-2151058853.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
