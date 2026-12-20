import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Terminal, 
  Sparkles, 
  Compass, 
  Code2, 
  Cpu, 
  Globe2, 
  Github, 
  Linkedin, 
  Mail,
  GraduationCap,
  FileText,
  ChevronDown
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const HeroSection = () => {
  // Typewriter state
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  const titles = personalInfo.titles;

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timeout;

    if (!isDeleting && charIndex <= currentTitle.length) {
      setDisplayText(currentTitle.substring(0, charIndex));
      timeout = setTimeout(() => setCharIndex(prev => prev + 1), 75);
    } else if (isDeleting && charIndex >= 0) {
      setDisplayText(currentTitle.substring(0, charIndex));
      timeout = setTimeout(() => setCharIndex(prev => prev - 1), 35);
    } else if (!isDeleting && charIndex > currentTitle.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && charIndex < 0) {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
      setCharIndex(0);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, titleIndex, titles]);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center items-center overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Typewriter */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Campus & Academic Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0d1c44]/80 border border-[#2c67ed]/40 backdrop-blur-md shadow-[0_0_15px_rgba(44,103,237,0.35)] mb-6 flex-wrap"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#38bdf8]" />
              </span>
              <span className="text-xs font-mono font-medium text-cyan-200 tracking-wide">
                Politeknik Negeri Lampung • NPM: {personalInfo.npm}
              </span>
              <GraduationCap className="w-3.5 h-3.5 text-yellow-300" />
            </motion.div>

            {/* Greeting & Giant Name */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2 mb-4"
            >
              <div className="text-slate-400 font-mono text-sm sm:text-base flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#2c67ed]" />
                <span>Halo, dunia! Saya</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-[#93c5fd] drop-shadow-[0_0_35px_rgba(44,103,237,0.45)]">
                  {personalInfo.name}
                </span>
              </h1>
            </motion.div>

            {/* Typewriter Text with Cosmic Glow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="min-h-[44px] sm:min-h-[52px] flex items-center mb-6"
            >
              <div className="text-xl sm:text-3xl md:text-4xl font-mono font-bold">
                <span className="text-slate-400">Saya seorang </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60a5fa] via-[#38bdf8] to-[#2c67ed] drop-shadow-[0_0_20px_rgba(44,103,237,0.8)] border-b-2 border-[#2c67ed]">
                  {displayText}
                </span>
                <span className="inline-block w-1 h-7 sm:h-9 bg-[#38bdf8] ml-1.5 animate-pulse" />
              </div>
            </motion.div>

            {/* Tagline / Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-300 max-w-xl font-light leading-relaxed mb-8"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto"
            >
              <button
                onClick={() => scrollTo('portfolio')}
                className="relative group px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-[#2c67ed] to-[#1e4cd6] hover:from-[#1d48e0] hover:to-[#2c67ed] shadow-[0_0_25px_rgba(44,103,237,0.65)] hover:shadow-[0_0_35px_rgba(44,103,237,0.9)] transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden w-full sm:w-auto"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
                <Compass className="w-4 h-4 text-cyan-200 group-hover:rotate-45 transition-transform duration-300" />
                <span>Lihat Sertifikat & Proyek</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={personalInfo.cvFile}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-cyan-200 bg-[#0c1840]/90 hover:bg-[#12235c] border border-[#2c67ed]/50 hover:border-cyan-400 shadow-[0_0_18px_rgba(44,103,237,0.3)] hover:shadow-[0_0_25px_rgba(44,103,237,0.6)] transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <FileText className="w-4 h-4 text-cyan-300" />
                <span>Lihat CV</span>
              </a>

              <button
                onClick={() => scrollTo('contact')}
                className="px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-200 bg-[#0a1435]/80 hover:bg-[#112154] border border-[#2c67ed]/40 hover:border-[#2c67ed] shadow-[0_0_15px_rgba(44,103,237,0.25)] hover:shadow-[0_0_25px_rgba(44,103,237,0.5)] transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <Mail className="w-4 h-4 text-[#60a5fa]" />
                <span>Hubungi Saya</span>
              </button>
            </motion.div>

            {/* Quick Contact & Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-4 text-slate-400 flex-wrap"
            >
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">Media:</span>
              <div className="flex items-center gap-2.5">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-[#0a122e] border border-[#2c67ed]/30 hover:border-[#2c67ed] text-xs font-mono text-slate-200 hover:text-white hover:shadow-[0_0_15px_rgba(44,103,237,0.6)] transition-all flex items-center gap-1.5"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4 text-cyan-300" />
                  <span>{personalInfo.githubUsername}</span>
                </a>
                <a
                  href={personalInfo.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-[#0a122e] border border-[#2c67ed]/30 hover:border-[#25d366] hover:text-[#25d366] hover:shadow-[0_0_15px_rgba(37,211,102,0.5)] transition-all"
                  aria-label="WhatsApp"
                >
                  <span className="w-2 h-2 rounded-full bg-[#25d366] block" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="p-2 rounded-lg bg-[#0a122e] border border-[#2c67ed]/30 hover:border-[#2c67ed] hover:text-cyan-300 hover:shadow-[0_0_15px_rgba(44,103,237,0.6)] transition-all"
                  aria-label="Email Me"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com/in/sarifah-elizabeth-simamora-20b810369"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-[#0a122e] border border-[#2c67ed]/30 hover:border-[#2c67ed] hover:text-[#60a5fa] hover:shadow-[0_0_15px_rgba(44,103,237,0.6)] transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Cosmic Visual / 3D Space Planet Illustration */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] flex items-center justify-center"
            >
              {/* Outer Pulsing Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#2c67ed]/20 via-[#1d48e0]/10 to-[#38bdf8]/20 blur-3xl animate-pulse-glow" />

              {/* Orbital Ring 1 */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#2c67ed]/40 animate-spin-slow pointer-events-none" />

              {/* Orbital Ring 2 (Tilted Ellipse) */}
              <div 
                className="absolute w-[125%] h-[60%] rounded-[100%] border border-[#38bdf8]/30 animate-spin-reverse pointer-events-none"
                style={{ transform: 'rotate(-25deg)' }}
              />

              {/* Central Glowing Planet / Sphere */}
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-gradient-to-br from-[#1a3891] via-[#0b173d] to-[#040816] p-[2px] shadow-[0_0_50px_rgba(44,103,237,0.7)] flex items-center justify-center overflow-hidden animate-float">
                {/* Surface texture & glow */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,_rgba(56,189,248,0.4),_transparent_70%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,_rgba(44,103,237,0.6),_transparent_50%)]" />

                {/* Cosmic Icon Graphic */}
                <div className="relative z-10 flex flex-col items-center justify-center text-center p-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#0e1c48]/90 border border-[#2c67ed]/60 flex items-center justify-center shadow-[0_0_25px_rgba(44,103,237,0.8)] mb-3">
                    <Code2 className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-300" />
                  </div>
                  <span className="font-mono text-xs sm:text-sm font-bold text-white tracking-wider">
                    POLINELA MI
                  </span>
                  <span className="text-[10px] text-cyan-300/90 font-mono mt-0.5">
                    NPM: {personalInfo.npm}
                  </span>
                </div>
              </div>

              {/* Floating Badge 1: React & Node.js */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-4 left-2 sm:-left-4 px-3 py-2 rounded-xl bg-[#0a1435]/90 border border-[#2c67ed]/50 backdrop-blur-md shadow-[0_0_20px_rgba(44,103,237,0.5)] flex items-center gap-2"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-xs font-mono font-semibold text-white">React & Node.js</span>
              </motion.div>

              {/* Floating Badge 2: PHP & MySQL */}
              <motion.div
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-6 right-0 sm:-right-4 px-3.5 py-2 rounded-xl bg-[#0a1435]/90 border border-[#38bdf8]/50 backdrop-blur-md shadow-[0_0_20px_rgba(56,189,248,0.4)] flex items-center gap-2"
              >
                <Globe2 className="w-3.5 h-3.5 text-sky-400" />
                <span className="text-xs font-mono font-semibold text-white">PHP & MySQL</span>
              </motion.div>

              {/* Floating Badge 3: Flutter & Mobile */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute -bottom-4 left-10 px-3 py-1.5 rounded-xl bg-[#0a1435]/90 border border-[#2c67ed]/50 backdrop-blur-md shadow-[0_0_15px_rgba(44,103,237,0.4)] flex items-center gap-2"
              >
                <Cpu className="w-3.5 h-3.5 text-[#60a5fa]" />
                <span className="text-xs font-mono font-medium text-slate-200">Flutter & Dart</span>
              </motion.div>

            </motion.div>
          </div>

        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-16 flex flex-col items-center justify-center">
          <button
            onClick={() => scrollTo('about')}
            className="group flex flex-col items-center gap-2 text-slate-400 hover:text-cyan-300 transition-colors"
            aria-label="Scroll ke bagian Tentang Saya"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-slate-400">Scroll ke Bawah</span>
            <ChevronDown className="w-5 h-5 animate-bounce text-[#2c67ed] group-hover:text-cyan-300" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
