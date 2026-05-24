import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export const metadata: Metadata = {
  title: "Safwah | Elite Crypto VAT Refund Dubai (صفوة)",
  description: "Skip airport queues at DXB. Scan receipts and receive instant UAE VAT refunds in USDC directly to your Sui wallet. Premium, secure, and made for Dubai's luxury shoppers.",
  keywords: "Safwah, Crypto VAT Refund, Dubai, Sui Blockchain, USDC, DXB Airport, Luxury Shopping Dubai, Tax Free UAE",
  authors: [{ name: "Safwah Developer" }],
  icons: {
    icon: "/favicon.ico",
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
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-deep-onyx text-white font-sans selection:bg-cyber-gold selection:text-black">
        {children}
      </body>
    </html>
  );
}
