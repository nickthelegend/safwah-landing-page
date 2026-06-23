import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: { default: 'SAFWAH — Pay in crypto, spend in Dirhams', template: '%s | SAFWAH' },
  description: 'The crypto payment rail for UAE tourism. Tourists pay in USDT or ETH, merchants settle instantly in AED — with on-chain VAT refunds and loyalty. Built on Polygon.',
  keywords: ['SAFWAH', 'UAE', 'Dirham', 'AED', 'crypto payments', 'Polygon', 'VAT refund', 'tourism', 'merchant settlement', 'PTSR'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-[#ebebeb] overflow-x-hidden">{children}</body>
    </html>
  );
}
