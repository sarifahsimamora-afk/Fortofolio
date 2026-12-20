import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Menu, 
  X, 
  Rocket, 
  User, 
  Briefcase, 
  Mail, 
  FileText,
  ArrowUpRight 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const FloatingNavbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Beranda', icon: Rocket },
    { id: 'about', label: 'Tentang', icon: User },
    { id: 'portfolio', label: 'Portofolio', icon: Briefcase },
    { id: 'contact', label: 'Kontak', icon: Mail },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'about', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl) {
          const top = sectionEl.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-4xl transition-all duration-300">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`relative px-4 py-2.5 md:px-6 md:py-3 rounded-full flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? 'bg-[#070e24]/90 backdrop-blur-xl border border-[#2c67ed]/50 shadow-[0_0_25px_rgba(44,103,237,0.45)]'
              : 'bg-[#08112e]/75 backdrop-blur-lg border border-[#2c67ed]/35 shadow-[0_0_20px_rgba(44,103,237,0.3)]'
          }`}
        >
          {/* Subtle outer neon halo */}
          <div className="absolute -inset-[1px] -z-10 rounded-full bg-gradient-to-r from-[#2c67ed]/40 via-[#38bdf8]/20 to-[#2c67ed]/40 blur-sm pointer-events-none opacity-80" />

          {/* Logo / Brand Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className="group flex items-center gap-2.5 text-slate-100 font-bold tracking-wider text-sm md:text-base focus:outline-none"
          >
            <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-[#1d48e0] via-[#2c67ed] to-[#38bdf8] flex items-center justify-center p-[1px] shadow-[0_0_12px_rgba(44,103,237,0.8)] group-hover:shadow-[0_0_18px_rgba(56,189,248,0.9)] transition-all">
              <div className="w-full h-full bg-[#050b1d] rounded-full flex items-center justify-center">
                <span className="font-mono text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-[#60a5fa] to-[#38bdf8]">
                  SE
                </span>
              </div>
            </div>
            <span className="hidden sm:inline-block font-sans font-semibold tracking-tight text-white group-hover:text-[#60a5fa] transition-colors">
              Sarifah<span className="text-[#2c67ed] group-hover:text-[#38bdf8]">.space</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabBadge"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2c67ed] to-[#1e48cb] shadow-[0_0_14px_rgba(44,103,237,0.7)] -z-10"
                    />
                  )}
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.cvFile}
              target="_blank"
              rel="noreferrer"
              className="relative hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-cyan-200 bg-[#0a1842] border border-[#2c67ed]/50 hover:border-cyan-400 hover:text-white shadow-[0_0_12px_rgba(44,103,237,0.3)] transition-all duration-300"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Lihat CV</span>
            </a>

            <button
              onClick={() => scrollTo('contact')}
              className="relative hidden sm:flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#2c67ed] to-[#3b82f6] hover:from-[#1d48e0] hover:to-[#2563eb] shadow-[0_0_15px_rgba(44,103,237,0.6)] hover:shadow-[0_0_22px_rgba(44,103,237,0.85)] transition-all duration-300 group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-cyan-200 animate-pulse" />
                <span>Kontak</span>
                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-300" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Menu Dropdown Modal */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-4 right-4 z-50 p-5 rounded-2xl bg-[#08122f]/95 backdrop-blur-2xl border border-[#2c67ed]/50 shadow-[0_0_35px_rgba(44,103,237,0.5)] md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#2c67ed] text-white shadow-[0_0_15px_rgba(44,103,237,0.6)] font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-cyan-300" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              <div className="pt-2 mt-2 border-t border-[#2c67ed]/20 flex flex-col gap-2">
                <a
                  href={personalInfo.cvFile}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0b173d] border border-[#2c67ed]/50 text-cyan-200 text-sm font-medium"
                >
                  <FileText className="w-4 h-4 text-cyan-300" />
                  <span>Buka / Unduh Dokumen CV</span>
                </a>

                <button
                  onClick={() => scrollTo('contact')}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#2c67ed] to-[#3b82f6] text-white font-medium text-sm shadow-[0_0_20px_rgba(44,103,237,0.7)]"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Ayo Diskusi & Terhubung</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingNavbar;
