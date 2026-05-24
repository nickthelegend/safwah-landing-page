import React from "react";
import { UaeFlagIcon, SafwahCalligraphy, GithubIcon, TwitterIcon } from "./Icons";
import { ArrowUpRight, Shield, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-void-black border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Decorative Gold Ambient Glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-cyber-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <div className="flex flex-col">
              <span className="font-serif text-3xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyber-gold via-sand-dark to-white">
                SAFWAH
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-cyber-gold/80 font-semibold mt-1">
                صفوة الاسترداد
              </span>
            </div>
            <p className="text-sm text-white/50 max-w-sm font-light leading-relaxed">
              Safwah delivers elite, instant VAT refunds in USDC on the Sui Blockchain, tailored specifically for luxury shoppers and international tourists visiting the United Arab Emirates.
            </p>
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-wider text-white/40">Registered Portal</span>
              <div className="h-4 w-px bg-white/10"></div>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-white/60">
                <UaeFlagIcon className="w-4 h-2.5" />
                <span>Dubai, UAE</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base text-white font-semibold mb-6 tracking-wide">Explore</h4>
            <ul className="flex flex-col gap-3">
              {["Home", "How it Works", "For Tourists", "For Merchants", "Stats"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-white/55 hover:text-cyber-gold transition-colors duration-300 flex items-center gap-1 group"
                  >
                    <span>{item}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Dev info */}
          <div>
            <h4 className="font-serif text-base text-white font-semibold mb-6 tracking-wide">Developer & Legal</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="#"
                  className="text-sm text-white/55 hover:text-cyber-gold transition-colors duration-300"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-white/55 hover:text-cyber-gold transition-colors duration-300"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-white/55 hover:text-cyber-gold transition-colors duration-300 flex items-center gap-2"
                >
                  <Shield className="w-4 h-4 text-cyber-gold/80" />
                  <span>Sui Security Audit</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Calligraphy decorative element */}
        <div className="flex justify-center border-t border-b border-white/5 py-8 mb-10">
          <div className="flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity duration-300">
            <SafwahCalligraphy className="h-12 w-auto" />
            <span className="text-[9px] uppercase tracking-[0.3em] text-sand-dark font-medium mt-1">
              النظام المالي الرقمي الفاخر
            </span>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-white/40">
          <div className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} Safwah. Built for </span>
            <span className="text-white/80 font-semibold tracking-wide hover:text-cyber-gold transition-colors">
              Sui Overflow 2026
            </span>
            <span className="px-1.5 py-0.5 bg-cyber-gold/10 border border-cyber-gold/25 rounded text-[9px] text-cyber-gold font-bold uppercase tracking-wider">
              Dubai, UAE
            </span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-cyber-gold transition-colors" aria-label="Twitter">
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a href="#" className="hover:text-cyber-gold transition-colors" aria-label="Github">
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
            <div className="h-4 w-px bg-white/10"></div>
            <div className="flex items-center gap-1 text-[10px]">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-red-500 fill-current" />
              <span>for Sui Blockchain</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
