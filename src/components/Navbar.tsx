"use client";

import React, { useState, useEffect } from "react";
import { UaeFlagIcon, SafwahCalligraphy } from "./Icons";
import { Menu, X, Check, Sparkles } from "lucide-react";

interface NavbarProps {
  onLaunchApp: () => void;
  walletAddress: string | null;
}

export default function Navbar({ onLaunchApp, walletAddress }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-deep-onyx/85 backdrop-blur-xl border-b border-glass-white py-4 shadow-xl"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo Brand area */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex flex-col items-start leading-none">
              <span
                className={`font-serif text-2xl font-black tracking-wider transition-all duration-300 ${
                  isScrolled
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-cyber-gold via-sand-dark to-white group-hover:from-white group-hover:to-cyber-gold"
                    : "text-black"
                }`}
              >
                SAFWAH
              </span>
              <span
                className={`font-sans text-[9px] uppercase tracking-[0.25em] font-bold mt-1 transition-all duration-300 ${
                  isScrolled ? "text-cyber-gold/80" : "text-black/60"
                }`}
              >
                صفوة الاسترداد
              </span>
            </div>
            <div
              className={`h-9 w-px transition-colors duration-300 hidden sm:block ${
                isScrolled ? "bg-white/20" : "bg-black/20"
              }`}
            ></div>
            <div className="scale-85 origin-left hidden sm:block">
              <SafwahCalligraphy className="h-8" dark={!isScrolled} />
            </div>
          </a>

          {/* Navigation links */}
          <nav className="hidden md:flex items-center gap-8">
            {["Home", "How it Works", "For Tourists", "For Merchants", "Stats"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className={`text-sm font-sans tracking-wide font-semibold relative py-1 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:transition-all after:duration-300 hover:after:w-full ${
                  isScrolled
                    ? "text-white/70 hover:text-cyber-gold after:bg-cyber-gold"
                    : "text-black/80 hover:text-black after:bg-black"
                }`}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                isScrolled
                  ? "bg-white/5 border border-white/10 text-white/80"
                  : "bg-black/5 border border-black/10 text-black/80"
              }`}
            >
              <UaeFlagIcon className="w-5 h-3.5" />
              <span>AED / USDC</span>
            </div>

            {/* Display Wallet Status if connected */}
            {walletAddress && (
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-emerald-deep/20 border border-emerald-glow/30 text-xs text-emerald-glow font-bold uppercase tracking-wider">
                <Check className="w-3.5 h-3.5 animate-pulse" />
                <span className="font-mono">{walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}</span>
              </div>
            )}

            <button
              onClick={onLaunchApp}
              className={`relative overflow-hidden flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 active:scale-95 shadow-md cursor-pointer group ${
                isScrolled
                  ? "bg-gradient-to-r from-cyber-gold to-sand-dark text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(253,224,71,0.25)]"
                  : "bg-black text-white hover:bg-black/90 hover:scale-105"
              }`}
            >
              {/* Shimmer Effect */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer pointer-events-none z-10"></span>
              <Sparkles className="w-3.5 h-3.5 relative z-20" />
              <span className="relative z-20">Launch App</span>
            </button>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <div className="flex items-center gap-3 md:hidden">
            {walletAddress && (
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-deep/45 border border-emerald-glow/20 text-[10px] text-emerald-glow font-bold uppercase">
                <Check className="w-3 h-3" />
                <span>Connected</span>
              </div>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 focus:outline-none transition-colors duration-300 ${
                isScrolled ? "text-white/80 hover:text-cyber-gold" : "text-black hover:text-black/70"
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <div
        className={`fixed inset-y-0 right-0 z-40 w-80 bg-void-black border-l border-white/10 p-8 pt-24 shadow-2xl transition-transform duration-500 cubic-bezier(0.22, 1, 0.36, 1) md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full justify-between">
          <div className="flex flex-col gap-6">
            <div className="scale-100 origin-left mb-4">
              <SafwahCalligraphy className="h-10" dark={false} />
            </div>

            {["Home", "How it Works", "For Tourists", "For Merchants", "Stats"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-sans text-white/80 hover:text-cyber-gold transition-colors font-medium"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4 mt-auto">
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white/80">
              <UaeFlagIcon className="w-6 h-4" />
              <span>United Arab Emirates (AED)</span>
            </div>

            {walletAddress && (
              <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-emerald-deep/20 border border-emerald-glow/20 text-xs text-emerald-glow font-mono">
                <span>Address:</span>
                <span>{walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}</span>
              </div>
            )}

            <button
              onClick={() => {
                onLaunchApp();
                setIsMobileMenuOpen(false);
              }}
              className="relative overflow-hidden w-full py-4 px-6 rounded-full bg-gradient-to-r from-cyber-gold to-sand-dark text-black flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:scale-103 active:scale-97 cursor-pointer"
            >
              {/* Shimmer Effect */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer pointer-events-none z-10"></span>
              <Sparkles className="w-4 h-4 relative z-20" />
              <span className="relative z-20">Launch App Portal</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
