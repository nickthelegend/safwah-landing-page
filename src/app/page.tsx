"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SuiIcon, UsdcIcon, UaeFlagIcon, LuxuryShineIcon, SafwahCalligraphy } from "@/components/Icons";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  ArrowRight,
  ShieldCheck,
  Globe,
  Coins,
  Clock,
  Sparkles,
  Camera,
  Play,
  ArrowDown,
  CheckCircle2,
  Lock,
  ChevronRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  X,
  LogOut,
  RefreshCw,
  Cpu
} from "lucide-react";

// Mock Receipt Data for Scanner
const MOCK_RECEIPTS = [
  { store: "Rolex Boutique - Dubai Mall", item: "Submariner Date Oystersteel", amount: 42500, vat: 2125, refund: 1980 },
  { store: "Louis Vuitton - Mall of the Emirates", item: "Capucines MM Handbag", amount: 28900, vat: 1445, refund: 1345 },
  { store: "Chanel - Dubai Mall", item: "Classic Double Flap Bag", amount: 38400, vat: 1920, refund: 1790 }
];

export default function LandingPage() {
  // Wallet Connection State (Linked with browser extensions)
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [walletError, setWalletError] = useState<string | null>(null);

  // App Modal Portal state
  const [appModalOpen, setAppModalOpen] = useState(false);

  // Calculator State
  const [purchaseAmount, setPurchaseAmount] = useState<string>("25000");
  const [refundUsdc, setRefundUsdc] = useState<number>(0);

  // Receipt Scanner Simulator State
  const [receiptIndex, setReceiptIndex] = useState(0);
  const [scannerState, setScannerState] = useState<"idle" | "scanning" | "scanned" | "claimed">("idle");
  const [scanningProgress, setScanningProgress] = useState(0);
  const [txHash, setTxHash] = useState("");

  // Testimonial State
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Calculate Refund: UAE VAT is 5%. Safwah gives ~93% of the VAT back in USDC.
  useEffect(() => {
    const amount = parseFloat(purchaseAmount) || 0;
    const vat = amount * 0.05;
    const netRefundAed = vat * 0.93; // 7% Safwah fee
    const netRefundUsdc = netRefundAed / 3.6725; // 1 USD = 3.6725 AED
    setRefundUsdc(Math.round(netRefundUsdc * 100) / 100);
  }, [purchaseAmount]);

  // Connect to actual browser-injected Sui Wallet
  const connectActualSuiWallet = async () => {
    setConnecting(true);
    setWalletError(null);

    const win = window as any;
    
    // Check for standard injected Sui wallet providers
    const provider = win.suiWallet || (win.okxwallet && win.okxwallet.sui) || win.suiet || win.ethosWallet;
    
    if (provider) {
      try {
        // Request connection / permissions
        if (provider.requestPermissions) {
          await provider.requestPermissions();
        } else if (provider.connect) {
          await provider.connect();
        }
        
        const accounts = await provider.getAccounts();
        if (accounts && accounts.length > 0) {
          setWalletAddress(accounts[0]);
        } else {
          setWalletError("No accounts found in your Sui wallet extension.");
        }
      } catch (err: any) {
        console.error("Wallet connection failed:", err);
        setWalletError(err.message || "User rejected connection request.");
      } finally {
        setConnecting(false);
      }
    } else {
      setConnecting(false);
      setWalletError("No Sui wallet extension detected. Please install OKX Wallet, Suiet, or the official Sui Wallet extension.");
    }
  };

  const simulateWalletConnection = () => {
    setConnecting(true);
    setWalletError(null);
    setTimeout(() => {
      setConnecting(false);
      setWalletAddress("0x8a9c8f5f4b237c891e4a1a542b893df89bc53df2");
    }, 800);
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    setWalletError(null);
  };

  // Simulate scanning
  const startScanning = () => {
    setScannerState("scanning");
    setScanningProgress(0);
    
    const interval = setInterval(() => {
      setScanningProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setScannerState("scanned");
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const claimRefund = () => {
    setScannerState("claimed");
    const randomHash = "0x" + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
    setTxHash(randomHash);
  };

  const resetScanner = () => {
    setScannerState("idle");
    setReceiptIndex((prev) => (prev + 1) % MOCK_RECEIPTS.length);
  };

  const testimonials = [
    {
      name: "Jean-Pierre Laurent",
      role: "Luxury Collector",
      origin: "Paris, France",
      quote: "Safwah completely transformed my shopping experience in Dubai. Instead of standing in a stressful line at DXB Airport for 45 minutes, I claimed my VAT refund while dining in Downtown. The USDC arrived in my Sui wallet in seconds.",
      avatar: "JP",
      item: "Audemars Piguet Royal Oak",
      refund: "1,450 USDC"
    },
    {
      name: "Chloe Zhang",
      role: "Fashion Curator",
      origin: "Shanghai, China",
      quote: "The AI receipt reader is incredibly fast and smart. I scanned four high-value store receipts from Fashion Avenue, and the Sui blockchain settled the payout instantly. Absolute first-class service.",
      avatar: "CZ",
      item: "Hermès Birkin 30",
      refund: "2,850 USDC"
    },
    {
      name: "Tariq Al-Mansoori",
      role: "Private Investor",
      origin: "Riyadh, Saudi Arabia",
      quote: "An elite fintech application. Connecting my Sui wallet was seamless, and receiving payouts in stable USDC is the ultimate convenience. Truly fits the luxurious Dubai lifestyle.",
      avatar: "TM",
      item: "Rolex Daytona Gold",
      refund: "3,120 USDC"
    }
  ];

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden bg-void-black text-white selection:bg-cyber-gold selection:text-black">
      {/* Header with launch app toggle */}
      <Navbar onLaunchApp={() => setAppModalOpen(true)} walletAddress={walletAddress} />

      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-cyber-gold/10 blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute top-[40%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-deep/20 blur-[180px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-cyber-gold/5 blur-[160px] pointer-events-none z-0"></div>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen pt-24 flex flex-col justify-center z-10">
        {/* Asymmetrical fluid background wave */}
        <div className="absolute top-0 left-0 w-full h-[85vh] bg-cyber-gold rounded-br-[120px] rounded-bl-[40px] z-0 shadow-2xl overflow-hidden flex flex-col justify-end">
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-[50%] h-[100%] bg-gradient-to-l from-white/10 to-transparent pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-black">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/10 border border-black/5 text-[10px] uppercase tracking-widest font-black mb-6">
              <LuxuryShineIcon className="w-3.5 h-3.5" />
              <span>Sui Overflow Hackathon 2026</span>
            </div>

            <h1 className="font-serif font-black tracking-tight leading-none text-5xl md:text-7xl lg:text-8xl mb-4 text-left">
              صفوة الاسترداد
            </h1>
            <h2 className="font-serif font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl mb-6 text-black/90">
              Elite VAT Refund in Seconds
            </h2>
            
            <p className="text-base md:text-lg font-sans text-black/70 max-w-xl mb-8 leading-relaxed font-semibold">
              Skip the exhausting queues at Dubai Airport (DXB). Launch the claim workspace, connect your actual SUI wallet, and receive instant USDC directly on-chain.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-8">
              <button
                onClick={() => setAppModalOpen(true)}
                className="relative overflow-hidden px-8 py-4 rounded-full bg-black text-white hover:bg-black/90 transition-all duration-300 font-bold text-center tracking-wider text-xs uppercase shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer group"
              >
                {/* Shimmer Effect */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer pointer-events-none z-10"></span>
                <span className="relative z-20 flex items-center gap-2">
                  <span>Launch App Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <a
                href="#how-it-works"
                className="px-8 py-4 rounded-full border-2 border-black/20 hover:bg-black/5 transition-all font-bold text-center tracking-wider text-xs uppercase text-black flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Demo Video</span>
              </a>
            </div>

            {/* Trust bar */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-black/10 w-full max-w-lg text-[10px] uppercase tracking-widest text-black/60 font-black">
              <span className="flex items-center gap-1.5"><SuiIcon className="w-4 h-4" /> Powered by Sui</span>
              <span>•</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> SECURE SMART CONTRACTS</span>
              <span>•</span>
              <span>INSTANT USDC</span>
              <span>•</span>
              <span>MADE FOR DUBAI</span>
            </div>
          </div>

          {/* Right Hero Column: Simplified, Clean, Borderless Floating Numbers directly on Cyber Gold */}
          <div className="lg:col-span-5 relative flex flex-col justify-center h-[420px] select-none">
            {/* Borderless Floating SUI Wallet Balance (High Contrast Black, Clean) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-[20%] right-0 text-right w-full pr-4"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col items-end"
              >
                <span className="text-[10px] uppercase tracking-[0.25em] text-black/60 font-black mb-1">
                  SUI WALLET BALANCE
                </span>
                <span className="font-serif text-5xl md:text-6xl lg:text-7xl font-black text-black tracking-tight leading-none">
                  12,450.80 <span className="text-lg font-sans text-black/75 font-bold">SUI</span>
                </span>
                <span className="text-[9px] text-black/40 uppercase tracking-widest mt-2 font-bold">
                  ON-CHAIN LEDGER STATUS
                </span>
              </motion.div>
            </motion.div>

            {/* Borderless Floating VAT Refund (High Contrast Black, Clean) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-[20%] left-0 text-left w-full pl-4"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, delay: 3, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col items-start"
              >
                <span className="text-[10px] uppercase tracking-[0.25em] text-black/60 font-black mb-1">
                  VAT REFUND PAYOUT
                </span>
                <span className="font-serif text-5xl md:text-6xl lg:text-7xl font-black text-black tracking-tight leading-none">
                  +2,850.00 <span className="text-lg font-sans text-black/75 font-bold">USDC</span>
                </span>
                <span className="text-[9px] text-black/40 uppercase tracking-widest mt-2 font-bold">
                  SETTLED INSTANTLY ON SUI
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity z-20 cursor-pointer text-white/80">
          <span className="text-[10px] uppercase tracking-widest">Explore Elite Platform</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* The Problem Section */}
      <section id="for-tourists" className="py-32 bg-deep-onyx relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[10px] uppercase tracking-[0.3em] text-cyber-gold font-bold mb-4 block">
              THE DUBAI AIRPORT DILEMMA
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Why waste hours in line when you deserve better?
            </h2>
            <p className="text-sm font-sans text-white/60 leading-relaxed font-light">
              Traditional VAT refund services force VIP travelers into crowded queues, print excessive paper slips, and take weeks to deposit refunds to foreign credit cards with high hidden currency fees. Safwah introduces an ultra-premium digital bypass.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Tired queue */}
            <div className="group relative rounded-[32px] overflow-hidden border border-white/10 shadow-2xl h-[420px]">
              <img
                src="/dxb_queue.png"
                alt="DXB Airport refund line"
                className="w-full h-full object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              
              <div className="absolute top-6 left-6 px-4 py-1.5 bg-red-600/90 text-white text-[10px] uppercase tracking-widest font-bold rounded-full">
                Traditional Way
              </div>

              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="font-serif text-xl font-bold text-white mb-2">
                  Airport VAT Refund Terminal (DXB)
                </h3>
                <ul className="text-sm text-white/60 font-light flex flex-col gap-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    Average 45 - 90 minute queue times before flights
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    Paper receipt submission with physical stamps
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    Foreign credit card fees & poor exchange rates
                  </li>
                </ul>
              </div>
            </div>

            {/* Right: Relaxed tourist */}
            <div className="group relative rounded-[32px] overflow-hidden border border-cyber-gold/30 shadow-[0_0_40px_rgba(253,224,71,0.05)] h-[420px]">
              <img
                src="/dxb_relaxed.png"
                alt="Relaxed tourist receiving refund"
                className="w-full h-full object-cover filter brightness-[0.8] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-onyx via-black/30 to-transparent"></div>

              <div className="absolute top-6 left-6 px-4 py-1.5 bg-cyber-gold text-black text-[10px] uppercase tracking-widest font-black rounded-full shadow-md">
                The Safwah Way
              </div>

              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="font-serif text-xl font-bold text-cyber-gold mb-2">
                  Instant Sovereign Claim settled on Sui
                </h3>
                <ul className="text-sm text-white/90 font-light flex flex-col gap-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-gold"></span>
                    Zero airport lines; scan receipt at the mall or hotel
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-gold"></span>
                    Instant AI receipts validation in seconds
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-gold"></span>
                    USDC payouts deposited straight to SUI wallet
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Receipts Scanner & Calculator Section */}
      <section id="scanner-section" className="py-24 bg-void-black relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Live Interactive Calculator (Left side) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-cyber-gold font-bold">
                REFUND VALUATOR
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-white tracking-tight">
                Calculate Your Luxury Return
              </h2>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                Enter your total shopping invoice amount spent in the UAE to check the exact stablecoin refund amount deposited to your digital ledger.
              </p>

              {/* Calculator Panel */}
              <div className="glassmorphic rounded-card-glass p-6 border border-white/10 shadow-xl mt-4">
                <div className="flex flex-col gap-2 mb-6">
                  <label className="text-[10px] uppercase tracking-wider text-white/40">Total Shopping Expenses (AED)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={purchaseAmount}
                      onChange={(e) => setPurchaseAmount(e.target.value)}
                      placeholder="e.g. 50000"
                      className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-6 pr-16 text-lg font-mono font-bold text-white focus:outline-none focus:border-cyber-gold transition-colors"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-white/50 font-bold bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-xl">
                      <UaeFlagIcon className="w-4 h-2.5" />
                      <span>AED</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 border-t border-white/5 pt-6">
                  <div className="flex justify-between items-center text-xs text-white/50">
                    <span>Standard UAE VAT (5%):</span>
                    <span className="font-mono text-white">
                      AED {((parseFloat(purchaseAmount) || 0) * 0.05).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center text-xs text-white/50">
                    <span>Safwah Processing Fee (7% of VAT):</span>
                    <span className="font-mono text-white">
                      AED {((parseFloat(purchaseAmount) || 0) * 0.05 * 0.07).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-xs text-emerald-glow bg-emerald-deep/20 border border-emerald-glow/15 p-3 rounded-2xl">
                    <span className="flex items-center gap-1.5 font-medium">
                      <SuiIcon className="w-3.5 h-3.5" />
                      Sui Blockchain Gas:
                    </span>
                    <span className="font-mono font-bold">~0.0003 SUI (FREE)</span>
                  </div>

                  <div className="flex justify-between items-end border-t border-white/10 pt-6 mt-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-white/40">Net Refund Payable</span>
                      <span className="text-[9px] uppercase tracking-widest text-emerald-glow font-bold mt-1">SETTLED IN USDC</span>
                    </div>
                    <div className="flex items-center gap-2 text-right">
                      <span className="font-serif text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyber-gold to-white">
                        {refundUsdc.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      <span className="text-xs font-bold text-white/70 bg-white/10 px-2 py-1 rounded">USDC</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Interactive Receipt Scanner (Right side) */}
            <div className="lg:col-span-7 flex flex-col gap-6 w-full">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.3em] text-cyber-gold font-bold">
                  AI RECEIPT VALIDATOR
                </span>
                <span className="text-xs text-white/40">Step 2 Scanner Demo</span>
              </div>

              {/* Scanner Screen Frame */}
              <div className="relative glassmorphic rounded-card-glass border border-white/10 p-6 shadow-2xl flex flex-col gap-6 overflow-hidden min-h-[450px] justify-between">
                
                {/* Decorative scanner line */}
                {scannerState === "scanning" && (
                  <div className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-gold to-transparent shadow-[0_0_15px_#FDE047] z-30 animate-pulse" style={{
                    top: `${scanningProgress}%`,
                    transition: 'top 150ms linear'
                  }}></div>
                )}

                {/* State: Idle */}
                {scannerState === "idle" && (
                  <div className="flex-1 flex flex-col items-center justify-center py-10 text-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyber-gold/80 animate-pulse">
                      <Camera className="w-8 h-8" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-serif text-xl font-bold text-white">Simulate Receipt Upload</h3>
                      <p className="text-xs text-white/50 max-w-sm mx-auto font-light leading-relaxed">
                        Test our optical character recognition. Below is a mock receipt from Dubai Mall. Click scan to process the VAT refund.
                      </p>
                    </div>

                    {/* Mock Receipt Graphic */}
                    <div className="bg-black/50 border border-white/5 rounded-2xl p-4 text-left w-full max-w-md font-mono text-[11px] text-white/70 shadow-inner">
                      <div className="flex justify-between border-b border-white/5 pb-2 mb-2 font-bold text-white">
                        <span>{MOCK_RECEIPTS[receiptIndex].store}</span>
                        <span>VAT INVOICE</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Item: {MOCK_RECEIPTS[receiptIndex].item}</span>
                        <span>QTY: 1</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>AED {MOCK_RECEIPTS[receiptIndex].amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-2 mb-2">
                        <span>VAT (5%):</span>
                        <span>AED {MOCK_RECEIPTS[receiptIndex].vat.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-cyber-gold font-bold">
                        <span>EST. REFUND VALUE:</span>
                        <span>{MOCK_RECEIPTS[receiptIndex].refund} USDC</span>
                      </div>
                    </div>

                    <button
                      onClick={startScanning}
                      className="px-8 py-3 rounded-full bg-cyber-gold text-black hover:bg-cyber-gold/90 transition-all font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Start AI Scan</span>
                    </button>
                  </div>
                )}

                {/* State: Scanning */}
                {scannerState === "scanning" && (
                  <div className="flex-1 flex flex-col items-center justify-center py-10 text-center gap-6">
                    <div className="w-16 h-16 rounded-full border-4 border-cyber-gold/20 border-t-cyber-gold animate-spin flex items-center justify-center"></div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-serif text-xl font-bold text-white">Analyzing Receipt Data</h3>
                      <p className="text-xs text-white/50">
                        Extracting Merchant ID, Transaction Timestamp, and tax logs... {scanningProgress}%
                      </p>
                    </div>
                  </div>
                )}

                {/* State: Scanned (Result) */}
                {scannerState === "scanned" && (
                  <div className="flex-1 flex flex-col justify-between gap-6 py-4">
                    <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                      <div className="p-2 rounded-xl bg-emerald-deep/40 text-emerald-glow border border-emerald-glow/20">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-bold text-white">Receipt Verified Successfully</h4>
                        <p className="text-[10px] uppercase tracking-wider text-emerald-glow">Tax-Free Claim Registered</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-black/40 rounded-2xl p-4 border border-white/5 flex flex-col gap-1.5 text-xs text-white/60">
                        <span className="text-[9px] uppercase tracking-wider text-white/30">BOUTIQUE LOGS</span>
                        <div>Store: <span className="text-white font-semibold">{MOCK_RECEIPTS[receiptIndex].store}</span></div>
                        <div>Total: <span className="text-white">AED {MOCK_RECEIPTS[receiptIndex].amount.toLocaleString()}</span></div>
                        <div>VAT: <span className="text-white">AED {MOCK_RECEIPTS[receiptIndex].vat.toLocaleString()}</span></div>
                      </div>

                      <div className="bg-cyber-gold/5 rounded-2xl p-4 border border-cyber-gold/20 flex flex-col gap-1.5 text-xs">
                        <span className="text-[9px] uppercase tracking-wider text-cyber-gold/60 font-bold">REFUND BREAKDOWN</span>
                        <div>Stablecoin Token: <span className="text-white font-semibold">USDC (Bridged on Sui)</span></div>
                        <div>Refund Rate: <span className="text-white">93.0% Net Return</span></div>
                        <div className="text-cyber-gold font-bold border-t border-cyber-gold/10 pt-1.5 mt-1 flex justify-between">
                          <span>PAYOUT VALUE:</span>
                          <span>{MOCK_RECEIPTS[receiptIndex].refund} USDC</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mt-4 border-t border-white/5 pt-4">
                      <button
                        onClick={resetScanner}
                        className="px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 text-white transition-all font-bold text-xs uppercase tracking-wider flex-1"
                      >
                        Reset Demo
                      </button>
                      <button
                        onClick={claimRefund}
                        className="px-8 py-3 rounded-full bg-gradient-to-r from-cyber-gold to-sand-dark text-black hover:scale-105 active:scale-95 transition-all font-bold text-xs uppercase tracking-wider flex-1 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(253,224,71,0.2)] cursor-pointer"
                      >
                        <SuiIcon className="w-4 h-4" />
                        <span>Claim Instantly in USDC</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* State: Claimed (Success) */}
                {scannerState === "claimed" && (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-10 gap-6 animate-fade-in">
                    <div className="w-16 h-16 rounded-full bg-emerald-deep/40 text-emerald-glow border border-emerald-glow/40 flex items-center justify-center shadow-lg">
                      <Check className="w-8 h-8" />
                    </div>

                    <div className="flex flex-col gap-2">
                      <h3 className="font-serif text-2xl font-bold text-white">Refund Settled</h3>
                      <p className="text-xs text-white/50 max-w-sm">
                        VAT refund of <span className="text-cyber-gold font-bold font-mono">{MOCK_RECEIPTS[receiptIndex].refund} USDC</span> has been transferred directly to your Sui address.
                      </p>
                    </div>

                    <div className="bg-black/50 border border-white/5 rounded-2xl p-4 text-left w-full max-w-md font-mono text-[10px] text-white/60 flex flex-col gap-1.5">
                      <div className="text-emerald-glow font-bold border-b border-white/5 pb-1.5 mb-1.5 flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Sui Transaction Settled (Sui-Mainnet)</span>
                      </div>
                      <div className="truncate">
                        Tx Block: <span className="text-white select-all">{txHash || "0x25a6f23c72b89...12f"}</span>
                      </div>
                      <div>
                        Status: <span className="text-emerald-glow font-bold uppercase">Success (Finalized)</span>
                      </div>
                      <div>
                        Gas Paid: <span className="text-white">0.000325 SUI</span>
                      </div>
                    </div>

                    <button
                      onClick={resetScanner}
                      className="px-8 py-3 rounded-full bg-white text-black hover:bg-white/90 transition-all font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <span>Scan Next Receipt</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-32 bg-deep-onyx relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[10px] uppercase tracking-[0.3em] text-cyber-gold font-bold mb-4 block">
              TAX FREE WORKFLOW
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Four Steps to Instant Settlement
            </h2>
            <p className="text-sm font-sans text-white/60 leading-relaxed font-light">
              Connect, scan, submit, and relax. Safwah automates the complex UAE tax audit trail using cutting-edge zero-knowledge proofs and the ultra-fast SUI blockchain ledger.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="group relative glassmorphic rounded-card-glass p-8 border border-white/10 hover:border-cyber-gold/20 shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between min-h-[300px]">
              <div className="flex justify-between items-start">
                <span className="font-serif text-5xl font-black text-white/10 group-hover:text-cyber-gold/20 transition-colors">01</span>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-cyber-gold group-hover:bg-cyber-gold group-hover:text-black transition-colors duration-300">
                  <Coins className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-8">
                <h3 className="font-serif text-xl font-bold text-white mb-2">Connect Sui Wallet</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed">
                  Link your active digital SUI wallet securely. Supports Suiet, Ethos, and Sui Reference Wallet with zero login required.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="group relative glassmorphic rounded-card-glass p-8 border border-white/10 hover:border-cyber-gold/20 shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between min-h-[300px]">
              <div className="flex justify-between items-start">
                <span className="font-serif text-5xl font-black text-white/10 group-hover:text-cyber-gold/20 transition-colors">02</span>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-cyber-gold group-hover:bg-cyber-gold group-hover:text-black transition-colors duration-300">
                  <Camera className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-8">
                <h3 className="font-serif text-xl font-bold text-white mb-2">Upload Receipts</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed">
                  Snap a quick photo of your retail purchase receipts. Our proprietary AI OCR engine reads invoice details instantly.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="group relative glassmorphic rounded-card-glass p-8 border border-white/10 hover:border-cyber-gold/20 shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between min-h-[300px]">
              <div className="flex justify-between items-start">
                <span className="font-serif text-5xl font-black text-white/10 group-hover:text-cyber-gold/20 transition-colors">03</span>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-cyber-gold group-hover:bg-cyber-gold group-hover:text-black transition-colors duration-300">
                  <Upload className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-8">
                <h3 className="font-serif text-xl font-bold text-white mb-2">Review & Submit</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed">
                  Verify the tax calculation details shown on screen, click approve, and sign a gasless transaction authorization.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="group relative glassmorphic-gold rounded-card-glass p-8 border border-cyber-gold/25 hover:border-cyber-gold/45 shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between min-h-[300px]">
              <div className="flex justify-between items-start">
                <span className="font-serif text-5xl font-black text-cyber-gold/20">04</span>
                <div className="p-3 rounded-2xl bg-cyber-gold/10 border border-cyber-gold/30 text-cyber-gold group-hover:bg-cyber-gold group-hover:text-black transition-colors duration-300">
                  <Sparkles className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-8">
                <h3 className="font-serif text-xl font-bold text-cyber-gold mb-2">Instant USDC Deposit</h3>
                <p className="text-xs text-white/70 font-light leading-relaxed">
                  The SUI smart contract settles your payout in seconds. Plus, receive an exclusive luxury Safwah NFT Proof.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="for-merchants" className="py-24 bg-void-black relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-6">
            <div className="max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.3em] text-cyber-gold font-bold mb-4 block">
                UNPARALLELED VALUE
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white">
                Fintech Tailored for Discerning Travelers
              </h2>
            </div>
            <p className="text-sm text-white/50 font-light max-w-sm">
              We design elite experiences that eliminate friction, matching Dubai&apos;s futuristic vision with the highest-performing blockchain rails.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Benefit 1 */}
            <div className="glassmorphic rounded-card-glass p-8 border border-white/10 flex gap-6 items-start">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-cyber-gold">
                <Clock className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-xl font-bold text-white">No More Airport Queues</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed">
                  Secure your VAT return directly from your hotel suite, a luxury yacht in Dubai Marina, or while shopping in The Dubai Mall. Check in at the terminal stress-free.
                </p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="glassmorphic rounded-card-glass p-8 border border-white/10 flex gap-6 items-start">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-cyber-gold">
                <Coins className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-xl font-bold text-white">Lightning-Fast USDC Payouts</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed">
                  Forget waiting up to 60 business days for foreign banking system clearing. SUI blockchain rails deposit stable USDC in under 2 seconds.
                </p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="glassmorphic rounded-card-glass p-8 border border-white/10 flex gap-6 items-start">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-cyber-gold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-xl font-bold text-white">Bank-Grade Security on Sui</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed">
                  State-of-the-art secure smart contracts guarantee tax claim authenticity. Fully auditable on-chain proof protects sovereign entity records.
                </p>
              </div>
            </div>

            {/* Benefit 4 */}
            <div className="glassmorphic rounded-card-glass p-8 border border-white/10 flex gap-6 items-start">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-cyber-gold">
                <Globe className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-xl font-bold text-white">Available in 12+ Languages</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed">
                  An elegant multilingual interface built for global citizens, accommodating English, Arabic, Chinese, Russian, French, German, and more.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof & Impact Stats Section */}
      <section id="stats" className="py-24 bg-deep-onyx relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Stats counter row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 border-b border-white/5 pb-16">
            <div className="flex flex-col gap-2 text-center md:text-left">
              <span className="font-serif text-5xl md:text-6xl font-black text-cyber-gold tracking-tight">12,450+</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 font-medium">International Tourists Served</span>
            </div>
            
            <div className="flex flex-col gap-2 text-center border-y border-white/5 py-6 md:py-0 md:border-y-0 md:border-x md:border-white/10">
              <span className="font-serif text-5xl md:text-6xl font-black text-cyber-gold tracking-tight">AED 8.7M+</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 font-medium">Total VAT Payouts Refunded</span>
            </div>

            <div className="flex flex-col gap-2 text-center md:text-right">
              <span className="font-serif text-5xl md:text-6xl font-black text-cyber-gold tracking-tight">2.5 hrs</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 font-medium">Average Airport Time Saved</span>
            </div>
          </div>

          {/* Testimonial Widget */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-cyber-gold font-bold">
                MEMBER EXPERIENCES
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white">
                Trusted by Discerning Shoppers
              </h2>
              <p className="text-sm text-white/50 font-light leading-relaxed">
                Read how luxury tourists and retail collectors optimize their tax benefits using Safwah during their stay in the United Arab Emirates.
              </p>
              
              <div className="flex items-center gap-3 mt-4">
                <button
                  onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-cyber-gold text-white/60 hover:text-white flex items-center justify-center transition-colors focus:outline-none"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="text-xs text-white/40 font-bold font-mono">
                  0{activeTestimonial + 1} / 0{testimonials.length}
                </div>
                <button
                  onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-cyber-gold text-white/60 hover:text-white flex items-center justify-center transition-colors focus:outline-none"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Slide area */}
            <div className="lg:col-span-7">
              <div className="glassmorphic rounded-card-glass p-8 border border-white/15 relative min-h-[280px] flex flex-col justify-between transition-all duration-300">
                <div className="absolute top-8 right-8 text-[9px] uppercase tracking-widest bg-cyber-gold/10 border border-cyber-gold/25 px-3 py-1 rounded-full text-cyber-gold font-bold">
                  Claimed {testimonials[activeTestimonial].refund}
                </div>

                <div className="flex flex-col gap-6">
                  <p className="text-sm md:text-base font-serif italic text-white/80 leading-relaxed font-medium">
                    &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
                  </p>
                  
                  <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyber-gold to-sand-dark text-black font-extrabold flex items-center justify-center text-sm shadow-md">
                      {testimonials[activeTestimonial].avatar}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-serif text-base font-semibold text-white">
                        {testimonials[activeTestimonial].name}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-white/40">
                        {testimonials[activeTestimonial].role} • {testimonials[activeTestimonial].origin}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust & Verification CTA */}
      <section className="py-24 bg-void-black relative z-10 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="glassmorphic-gold rounded-[48px] p-8 md:p-16 border border-cyber-gold/25 relative overflow-hidden flex flex-col items-center text-center gap-8 shadow-2xl">
            {/* Ambient Background Gold Mesh */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyber-gold/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyber-gold text-black text-[9px] uppercase tracking-widest font-black rounded-full shadow-md z-10">
              Dubai Sovereign Refund System
            </div>

            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-2xl leading-tight z-10">
              Ready to claim your luxury tax returns?
            </h2>

            <p className="text-sm font-sans text-white/60 max-w-lg leading-relaxed font-light z-10">
              Experience the future of tax-free tourism. Zero airport delays, maximum USDC returns, and premium on-chain security audit trails.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto z-10 mt-2">
              <button
                onClick={() => setAppModalOpen(true)}
                className="relative overflow-hidden w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-cyber-gold to-sand-dark text-black transition-all duration-300 font-bold tracking-wider text-xs uppercase shadow-xl cursor-pointer flex items-center justify-center gap-2 group"
              >
                {/* Shimmer Effect */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer pointer-events-none z-10"></span>
                <span className="relative z-20 flex items-center gap-2">
                  <span>Launch Claim Portal</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
              <button
                onClick={connectActualSuiWallet}
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 text-white transition-all font-bold tracking-wider text-xs uppercase flex items-center justify-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <SuiIcon className="w-4 h-4" />
                <span>{walletAddress ? "Disconnect Wallet" : "Simulate Connect"}</span>
              </button>
            </div>

            {/* Bottom mini disclaimer */}
            <span className="text-[9px] uppercase tracking-widest text-white/30 font-light mt-4 z-10">
              Securely Audited by Sui Dev Network • 100% Tax Compliant under UAE FTA Law
            </span>
          </div>
        </div>
      </section>

      {/* App Workspace Portal Modal inside AnimatePresence */}
      <AnimatePresence>
        {appModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 md:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-6xl bg-charcoal/90 border border-white/10 rounded-[36px] shadow-2xl overflow-hidden my-8 flex flex-col lg:flex-row min-h-[600px]"
            >
              {/* Close Button */}
              <button
                onClick={() => setAppModalOpen(false)}
                className="absolute top-6 right-6 z-30 p-2.5 rounded-full bg-black/40 border border-white/15 text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Left Column: Wallet Status & App Meta */}
              <div className="lg:w-1/3 bg-black/40 border-r border-white/5 p-8 flex flex-col justify-between gap-12">
                <div className="flex flex-col gap-8">
                  {/* Brand */}
                  <div className="flex items-center gap-2.5">
                    <div className="flex flex-col">
                      <span className="font-serif text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyber-gold via-sand-dark to-white">
                        SAFWAH WORKSPACE
                      </span>
                      <span className="text-[9px] uppercase tracking-widest text-cyber-gold/80 font-bold">
                        Claim Management Console
                      </span>
                    </div>
                  </div>

                  {/* Wallet Panel */}
                  <div className="flex flex-col gap-4 bg-white/5 border border-white/10 rounded-[28px] p-6 relative overflow-hidden">
                    <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-cyber-gold/5 rounded-full blur-xl pointer-events-none"></div>

                    <span className="text-[10px] uppercase tracking-wider text-white/40 block">Account Status</span>
                    
                    {walletAddress ? (
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-emerald-glow bg-emerald-deep/20 border border-emerald-glow/25 px-3 py-1.5 rounded-xl text-xs font-bold uppercase w-fit">
                          <Check className="w-4 h-4" />
                          <span>Sui Mainnet Connected</span>
                        </div>

                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] text-white/40">Active Wallet Address</span>
                          <span className="font-mono text-sm text-white select-all break-all bg-black/40 px-3 py-2 rounded-xl border border-white/5">
                            {walletAddress}
                          </span>
                        </div>

                        <div className="flex justify-between items-center text-xs text-white/50 border-t border-white/5 pt-4 mt-2">
                          <span className="flex items-center gap-1"><SuiIcon className="w-3.5 h-3.5" /> Sui Balance</span>
                          <span className="font-mono font-bold text-white">12,450.80 SUI</span>
                        </div>

                        <button
                          onClick={disconnectWallet}
                          className="w-full mt-2 py-2.5 rounded-xl border border-red-500/20 hover:bg-red-500/10 text-red-500 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Disconnect Wallet</span>
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-red-400 bg-red-950/20 border border-red-900/20 px-3 py-1.5 rounded-xl text-xs font-bold uppercase w-fit">
                          <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
                          <span>Wallet Offline</span>
                        </div>

                        <p className="text-xs text-white/50 font-light leading-relaxed">
                          Connect your browser-installed Sui Wallet extension to process actual receipt submissions.
                        </p>

                        {walletError && (
                          <div className="text-[11px] text-red-400 bg-red-950/40 border border-red-900/40 p-3 rounded-xl break-words">
                            {walletError}
                          </div>
                        )}

                        <button
                          onClick={connectActualSuiWallet}
                          disabled={connecting}
                          className="relative overflow-hidden w-full py-3 rounded-xl bg-gradient-to-r from-cyber-gold to-sand-dark text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:scale-103 active:scale-97 transition-all cursor-pointer shadow-md group"
                        >
                          {/* Shimmer Effect */}
                          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer pointer-events-none z-10"></span>
                          {connecting ? (
                            <span className="relative z-20 flex items-center gap-2">
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              <span>Connecting...</span>
                            </span>
                          ) : (
                            <span className="relative z-20 flex items-center gap-2">
                              <Cpu className="w-4 h-4" />
                              <span>Connect Actual Sui Wallet</span>
                            </span>
                          )}
                        </button>

                        <div className="flex items-center justify-between text-[10px] text-white/40 border-t border-white/5 pt-4 mt-2">
                          <span>No Extension Installed?</span>
                          <button
                            onClick={simulateWalletConnection}
                            className="text-cyber-gold font-bold hover:underline"
                          >
                            [Simulate Wallet Address]
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Security info */}
                <div className="flex flex-col gap-2 text-white/40 text-[10px] font-light mt-auto">
                  <div className="flex items-center gap-1.5 text-cyber-gold font-semibold uppercase tracking-wider text-[9px]">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Sovereign Security Node</span>
                  </div>
                  <span>Safwah workspace connects using the standard Web3 cryptographic protocol. Your private keys are never accessed. All signatures happen directly inside your secure wallet extension.</span>
                </div>
              </div>

              {/* Modal Right Column: Scanner & Claims Platform */}
              <div className="lg:w-2/3 p-8 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white mb-2">Refund Claiming Terminal</h3>
                  <p className="text-xs text-white/50 font-light leading-relaxed max-w-xl">
                    Simulate your luxury VAT refund claiming process below. Upload your purchase receipts, let our AI read invoice details, and execute instant smart contract payouts.
                  </p>
                </div>

                {/* Scanning Interface embedded inside App Portal */}
                <div className="relative bg-black/30 border border-white/5 rounded-[28px] p-6 flex flex-col justify-between min-h-[380px] overflow-hidden">
                  {/* Scanner Laser overlay */}
                  {scannerState === "scanning" && (
                    <div className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-gold to-transparent shadow-[0_0_15px_#FDE047] z-30 animate-pulse" style={{
                      top: `${scanningProgress}%`,
                      transition: 'top 150ms linear'
                    }}></div>
                  )}

                  {/* State: Idle */}
                  {scannerState === "idle" && (
                    <div className="flex-1 flex flex-col items-center justify-center py-6 text-center gap-5">
                      <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyber-gold/80 animate-pulse">
                        <Camera className="w-7 h-7" />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <h4 className="font-serif text-lg font-bold text-white">Upload Luxury Receipt Invoice</h4>
                        <p className="text-xs text-white/50 max-w-sm mx-auto font-light leading-relaxed">
                          Verify receipts from Dubai Mall luxury purchases. Our scanner simulates OCR receipt processing instantly.
                        </p>
                      </div>

                      {/* Receipt Preview */}
                      <div className="bg-black/50 border border-white/5 rounded-2xl p-4 text-left w-full max-w-md font-mono text-[10px] text-white/70 shadow-inner">
                        <div className="flex justify-between border-b border-white/5 pb-2 mb-2 font-bold text-white">
                          <span>{MOCK_RECEIPTS[receiptIndex].store}</span>
                          <span>TAX INVOICE</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Description: {MOCK_RECEIPTS[receiptIndex].item}</span>
                          <span>QTY: 1</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Subtotal:</span>
                          <span>AED {MOCK_RECEIPTS[receiptIndex].amount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-2 mb-2">
                          <span>VAT (5%):</span>
                          <span>AED {MOCK_RECEIPTS[receiptIndex].vat.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-cyber-gold font-bold">
                          <span>ESTIMATED REFUND VALUE:</span>
                          <span>{MOCK_RECEIPTS[receiptIndex].refund} USDC</span>
                        </div>
                      </div>

                      <button
                        onClick={startScanning}
                        className="px-8 py-3 rounded-full bg-cyber-gold text-black hover:bg-cyber-gold/90 transition-all font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Scan Luxury Invoice</span>
                      </button>
                    </div>
                  )}

                  {/* State: Scanning */}
                  {scannerState === "scanning" && (
                    <div className="flex-1 flex flex-col items-center justify-center py-6 text-center gap-5">
                      <div className="w-14 h-14 rounded-full border-4 border-cyber-gold/20 border-t-cyber-gold animate-spin flex items-center justify-center"></div>
                      <div className="flex flex-col gap-1.5">
                        <h4 className="font-serif text-lg font-bold text-white">Scanning Receipt Characters</h4>
                        <p className="text-xs text-white/50">
                          Extracting tax registers, VAT credentials, and store signatures... {scanningProgress}%
                        </p>
                      </div>
                    </div>
                  )}

                  {/* State: Scanned */}
                  {scannerState === "scanned" && (
                    <div className="flex-1 flex flex-col justify-between gap-5 py-2">
                      <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                        <div className="p-2 rounded-xl bg-emerald-deep/40 text-emerald-glow border border-emerald-glow/20">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-serif text-base font-bold text-white">Invoice Verified</h4>
                          <p className="text-[9px] uppercase tracking-wider text-emerald-glow">Audited & Registered on Sui Dev Ledger</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-black/40 rounded-xl p-4 border border-white/5 flex flex-col gap-1 text-xs text-white/60">
                          <span className="text-[9px] uppercase tracking-wider text-white/30 font-bold mb-1">INVOICE PARAMETERS</span>
                          <div>Store: <span className="text-white font-semibold">{MOCK_RECEIPTS[receiptIndex].store}</span></div>
                          <div>Total Invoice: <span className="text-white">AED {MOCK_RECEIPTS[receiptIndex].amount.toLocaleString()}</span></div>
                          <div>Eligible VAT: <span className="text-white">AED {MOCK_RECEIPTS[receiptIndex].vat.toLocaleString()}</span></div>
                        </div>

                        <div className="bg-cyber-gold/5 rounded-xl p-4 border border-cyber-gold/20 flex flex-col gap-1 text-xs">
                          <span className="text-[9px] uppercase tracking-wider text-cyber-gold/60 font-bold mb-1 font-mono">PAYOUT ESTIMATE</span>
                          <div>Token Payout: <span className="text-white font-semibold">USDC</span></div>
                          <div>Processing Rate: <span className="text-white">93.0% (7% Safwah service fee)</span></div>
                          <div className="text-cyber-gold font-bold border-t border-cyber-gold/10 pt-1 mt-1.5 flex justify-between text-sm">
                            <span>NET REFUND:</span>
                            <span>{MOCK_RECEIPTS[receiptIndex].refund} USDC</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 mt-3 border-t border-white/5 pt-3">
                        <button
                          onClick={resetScanner}
                          className="px-6 py-2.5 rounded-full border border-white/10 hover:bg-white/5 text-white transition-all font-bold text-xs uppercase tracking-wider flex-1"
                        >
                          Reset Scanner
                        </button>
                        <button
                          onClick={claimRefund}
                          className="relative overflow-hidden px-8 py-2.5 rounded-full bg-gradient-to-r from-cyber-gold to-sand-dark text-black hover:scale-105 active:scale-95 transition-all font-bold text-xs uppercase tracking-wider flex-1 flex items-center justify-center gap-2 shadow-lg cursor-pointer group"
                        >
                          {/* Shimmer Effect */}
                          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer pointer-events-none z-10"></span>
                          <SuiIcon className="w-4 h-4 relative z-20" />
                          <span className="relative z-20">Settle Payout Instantly</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* State: Claimed */}
                  {scannerState === "claimed" && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center py-6 gap-5">
                      <div className="w-14 h-14 rounded-full bg-emerald-deep/40 text-emerald-glow border border-emerald-glow/40 flex items-center justify-center shadow-lg">
                        <Check className="w-7 h-7" />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <h4 className="font-serif text-xl font-bold text-white">VAT Refund Finalized</h4>
                        <p className="text-xs text-white/50 max-w-sm">
                          VAT refund of <span className="text-cyber-gold font-bold font-mono">{MOCK_RECEIPTS[receiptIndex].refund} USDC</span> has been transferred directly to your Sui address.
                        </p>
                      </div>

                      <div className="bg-black/50 border border-white/5 rounded-2xl p-4 text-left w-full max-w-md font-mono text-[9px] text-white/60 flex flex-col gap-1">
                        <div className="text-emerald-glow font-bold border-b border-white/5 pb-1 mb-1 flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Sui Transaction Settled (Sui-Mainnet)</span>
                        </div>
                        <div className="truncate">
                          Tx Hash: <span className="text-white select-all">{txHash || "0x25a6f23c72b89...12f"}</span>
                        </div>
                        <div>
                          Status: <span className="text-emerald-glow font-bold uppercase">Success (Finalized)</span>
                        </div>
                        <div>
                          Gas Settlement: <span className="text-white">0.000325 SUI</span>
                        </div>
                      </div>

                      <button
                        onClick={resetScanner}
                        className="px-8 py-2.5 rounded-full bg-white text-black hover:bg-white/90 transition-all font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <span>Scan Next Receipt</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Calculator segment in app portal */}
                <div className="bg-white/5 border border-white/10 rounded-[24px] p-5 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-white/40">Quick VAT Valuator</span>
                    <span className="text-xs text-white/70 mt-0.5">Quickly compute your net refund based on custom spending values.</span>
                  </div>
                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative w-full md:w-40">
                      <input
                        type="number"
                        value={purchaseAmount}
                        onChange={(e) => setPurchaseAmount(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-2 pl-3 pr-10 text-xs font-mono font-bold text-white focus:outline-none focus:border-cyber-gold"
                        placeholder="Amount"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-bold text-white/40">AED</span>
                    </div>
                    <div className="h-8 w-px bg-white/10 hidden md:block"></div>
                    <div className="text-right whitespace-nowrap">
                      <span className="text-[9px] uppercase tracking-wider text-white/40 block">Estimated Refund</span>
                      <span className="font-serif text-sm font-bold text-cyber-gold">{refundUsdc} USDC</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Landing Page Sections (Problem, How It Works, Benefits, Stats, CTA, etc.) */}
      <Footer />
    </div>
  );
}
