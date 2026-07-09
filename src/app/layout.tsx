import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// endl.io's exact display face — clean geometric grotesk, used at 600/700 with tight tracking.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// SAFWAH's crypto-native signature — used for eyebrows, amounts, addresses, data.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'SAFWAH — Crypto in. Dirhams out.', template: '%s | SAFWAH' },
  description: 'The crypto payment rail for the UAE. Pay in USDT or ETH; merchants settle instantly in AED — with on-chain VAT refunds and loyalty. Live on Polygon.',
  keywords: ['SAFWAH', 'UAE', 'Dirham', 'AED', 'crypto payments', 'Polygon', 'VAT refund', 'merchant settlement', 'PTSR'],
  openGraph: {
    title: 'SAFWAH — Crypto in. Dirhams out.',
    description: 'The crypto payment rail for the UAE — pay in USDT/ETH, settle instantly in AED. Live on Polygon.',
    type: 'website',
    siteName: 'SAFWAH',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAFWAH — Crypto in. Dirhams out.',
    description: 'The crypto payment rail for the UAE — pay in USDT/ETH, settle instantly in AED. Live on Polygon.',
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
      className={`${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">{children}</body>
    </html>
  );
}
