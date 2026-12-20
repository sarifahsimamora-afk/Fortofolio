import React from 'react';
import { ArrowUp, Heart, Rocket } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[#2c67ed]/25 bg-[#030714]/90 backdrop-blur-md pt-14 pb-12 overflow-hidden">
      {/* Top subtle blue glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#2c67ed] to-transparent shadow-[0_0_15px_rgba(44,103,237,0.8)]" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#2c67ed] flex items-center justify-center text-white shadow-[0_0_12px_rgba(44,103,237,0.8)]">
                <Rocket className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-white tracking-wide">
                Sarifah<span className="text-[#38bdf8]">.space</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 max-w-sm font-light">
              D3 Manajemen Informatika • Politeknik Negeri Lampung (NPM: {personalInfo.npm})
            </p>
          </div>

          {/* Cosmic Quote */}
          <div className="text-center md:text-right text-xs font-mono text-slate-400 max-w-md">
            <span className="text-[#38bdf8] font-bold">"Per aspera ad astra"</span>
            <p className="text-slate-500 mt-0.5">Melalui kerja keras menuju bintang-bintang.</p>
          </div>

          {/* Back to top button */}
          <div>
            <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-[#081230] border border-[#2c67ed]/40 hover:border-[#2c67ed] text-cyan-300 hover:text-white shadow-[0_0_15px_rgba(44,103,237,0.3)] hover:shadow-[0_0_25px_rgba(44,103,237,0.7)] transition-all group"
              aria-label="Kembali ke atas"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-[#2c67ed]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-mono">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Dibuat dengan</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 inline fill-rose-500" />
            <span>menggunakan React + Tailwind CSS + Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
