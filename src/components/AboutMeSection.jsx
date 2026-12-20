import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, 
  Briefcase, 
  Rocket, 
  Code, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  BookOpen,
  IdCard,
  FileText,
  Languages,
  X,
  ExternalLink
} from 'lucide-react';
import { Download } from 'lucide-react';
import { personalInfo, educationHistory, experienceHistory } from '../data/portfolioData';

const iconMap = {
  Rocket,
  Code,
  Award,
  Sparkles
};

const AboutMeSection = () => {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <section id="about" className="relative py-24 sm:py-32 z-10">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a1840] border border-[#2c67ed]/40 text-xs font-mono text-cyan-300 mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>PROFIL & REKAM JEJAK</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Tentang <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60a5fa] via-[#38bdf8] to-[#2c67ed]">Saya</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base mt-3"
          >
            Mengenal profil saya sebagai mahasiswa D3 Manajemen Informatika Politeknik Negeri Lampung dan portofolio keahlian rekayasa aplikasi.
          </motion.p>
        </div>

        {/* Top Block: Profile Bio & Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-24">
          
          {/* Profile Picture with Cosmic Halo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-64 h-80 sm:w-80 sm:h-96">
              {/* Outer Cosmic Aura */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#2c67ed] via-[#38bdf8] to-[#1e1b4b] opacity-40 blur-xl animate-pulse-glow" />

              {/* Cybernetic Geometric Frame */}
              <div className="relative w-full h-full rounded-3xl bg-[#070f26] border-2 border-[#2c67ed]/60 p-3 shadow-[0_0_35px_rgba(44,103,237,0.45)] overflow-hidden">
                
                {/* Profile Image of Sarifah Elizabeth Simamora */}
                <div className="w-full h-full rounded-2xl overflow-hidden relative group">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top contrast-105 brightness-100 group-hover:scale-105 transition-all duration-700"
                  />
                  {/* Subtle cosmic vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030717]/90 via-transparent to-transparent pointer-events-none" />

                  {/* Corner Tech Brackets */}
                  <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-cyan-400" />
                  <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-cyan-400" />
                  <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-cyan-400" />
                  <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-cyan-400" />

                  {/* Status Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-[#081230]/95 border border-[#2c67ed]/50 backdrop-blur-md flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-[11px] font-mono font-medium text-slate-200">Mahasiswa Aktif</span>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-cyan-300">NPM: {personalInfo.npm}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Profile Description & Mission */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="space-y-3">
              <div className="inline-block px-3 py-1 rounded-lg bg-[#0e1d4b] border border-[#2c67ed]/40 text-xs font-mono text-[#38bdf8]">
                Politeknik Negeri Lampung • D3 Manajemen Informatika
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                Halo, saya <span className="text-[#38bdf8]">{personalInfo.name}</span>.
              </h3>
              
              {/* Authentic Profile from CV */}
              <div className="p-4 rounded-2xl bg-[#081438]/80 border-l-4 border-l-[#2c67ed] border border-[#2c67ed]/25 shadow-inner">
                <p className="text-slate-200 leading-relaxed text-sm sm:text-base font-light italic">
                  "{personalInfo.bio}"
                </p>
              </div>

              <p className="text-slate-300 leading-relaxed text-xs sm:text-sm font-light">
                Memiliki pengalaman nyata membangun proyek full-stack seperti platform pemesanan makanan <strong>CariMakan (React, Vite, Node.js, Express, JWT)</strong>, serta sistem pemantauan armada dinas <strong>Monitoring Kendaraan Operasional</strong>.
              </p>
            </div>

            {/* Quick Details Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#081335]/70 border border-[#2c67ed]/25">
                <GraduationCap className="w-4 h-4 text-[#38bdf8]" />
                <span className="text-xs text-slate-300">Kampus: <strong className="text-white">Polinela</strong></span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#081335]/70 border border-[#2c67ed]/25">
                <IdCard className="w-4 h-4 text-[#38bdf8]" />
                <span className="text-xs text-slate-300">NPM: <strong className="text-cyan-300">{personalInfo.npm}</strong></span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#081335]/70 border border-[#2c67ed]/25">
                <MapPin className="w-4 h-4 text-[#38bdf8]" />
                <span className="text-xs text-slate-300">Lokasi: <strong className="text-white">{personalInfo.location}</strong></span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#081335]/70 border border-[#2c67ed]/25">
                <Languages className="w-4 h-4 text-[#38bdf8]" />
                <span className="text-xs text-slate-300">Bahasa: <strong className="text-white">Indonesia & Inggris</strong></span>
              </div>
            </div>

            {/* View CV Button */}
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => setCvModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2c67ed] to-[#3b82f6] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-[0_0_20px_rgba(44,103,237,0.5)] hover:shadow-[0_0_30px_rgba(44,103,237,0.8)] transition-all"
              >
                <FileText className="w-4 h-4 text-cyan-200" />
                <span>Lihat Dokumen CV Lengkap</span>
              </button>
              <a
                href={personalInfo.cvPdf}
                download="CV_Sarifah_Elizabeth_Simamora.pdf"
                className="px-5 py-2.5 rounded-xl border border-[#2c67ed]/50 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 hover:bg-[#2c67ed]/15 transition-all"
              >
                <Download className="w-4 h-4 text-cyan-200" />
                <span>Unduh CV (PDF)</span>
              </a>
            </div>
          </motion.div>

        </div>

        {/* Project & Competency Statistics Grid */}
        <div className="mb-28">
          <div className="text-center mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-300">METRIK & STATISTIK</span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">Pencapaian Kompetensi</h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {personalInfo.stats.map((stat, idx) => {
              const Icon = iconMap[stat.icon] || Rocket;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative group p-5 sm:p-6 rounded-2xl bg-[#070e24]/80 border border-[#2c67ed]/30 hover:border-[#2c67ed] hover:shadow-[0_0_25px_rgba(44,103,237,0.4)] backdrop-blur-md transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#2c67ed]/10 rounded-full blur-2xl group-hover:bg-[#2c67ed]/20 transition-all pointer-events-none" />
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#0d1a45] border border-[#2c67ed]/50 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-[#38bdf8]" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">#0{idx + 1}</span>
                  </div>

                  <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight drop-shadow-[0_0_15px_rgba(44,103,237,0.5)]">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold text-slate-200 mt-1">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {stat.subtext}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Education & Experience Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Riwayat Pendidikan (Education History) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 pb-3 border-b border-[#2c67ed]/25">
              <div className="p-2.5 rounded-xl bg-[#0c1842] border border-[#2c67ed]/50 text-cyan-300">
                <GraduationCap className="w-6 h-6 text-[#38bdf8]" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Riwayat Pendidikan</h3>
                <p className="text-xs text-slate-400">Pendidikan formal dan sertifikasi kurikulum global</p>
              </div>
            </div>

            <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#2c67ed] before:via-[#38bdf8] before:to-transparent">
              {educationHistory.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Glowing Node Dot */}
                  <div className="absolute -left-[27px] top-1.5 w-4 h-4 rounded-full bg-[#050c1e] border-2 border-[#2c67ed] group-hover:border-cyan-400 group-hover:shadow-[0_0_12px_rgba(56,189,248,0.8)] transition-all" />

                  <div className="p-5 rounded-2xl bg-[#070e24]/75 border border-[#2c67ed]/25 hover:border-[#2c67ed]/60 transition-all duration-300 backdrop-blur-sm group-hover:shadow-[0_0_20px_rgba(44,103,237,0.25)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#2c67ed]/20 text-cyan-300 border border-[#2c67ed]/40">
                        {edu.badge}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-[#2c67ed]" />
                        <span>{edu.period}</span>
                      </div>
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {edu.institution}
                    </h4>
                    <div className="text-sm font-medium text-[#60a5fa] mt-0.5">
                      {edu.degree}
                    </div>

                    {edu.gpa && (
                      <div className="inline-block mt-1 text-xs font-mono font-semibold text-cyan-300 bg-[#0d1f4d] px-2.5 py-0.5 rounded border border-[#2c67ed]/30">
                        {edu.gpa}
                      </div>
                    )}

                    <p className="text-xs sm:text-sm text-slate-300 font-light mt-2.5 leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Pengalaman & Proyek Kerja */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 pb-3 border-b border-[#2c67ed]/25">
              <div className="p-2.5 rounded-xl bg-[#0c1842] border border-[#2c67ed]/50 text-cyan-300">
                <Briefcase className="w-6 h-6 text-[#2c67ed]" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Aktivitas & Pengalaman Proyek</h3>
                <p className="text-xs text-slate-400">Pengembangan aplikasi web/mobile & kesiapan magang</p>
              </div>
            </div>

            <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#38bdf8] before:via-[#2c67ed] before:to-transparent">
              {experienceHistory.map((exp, idx) => (
                <div key={idx} className="relative group">
                  {/* Glowing Node Dot */}
                  <div className="absolute -left-[27px] top-1.5 w-4 h-4 rounded-full bg-[#050c1e] border-2 border-[#38bdf8] group-hover:border-[#2c67ed] group-hover:shadow-[0_0_12px_rgba(44,103,237,0.8)] transition-all" />

                  <div className="p-5 rounded-2xl bg-[#070e24]/75 border border-[#2c67ed]/25 hover:border-[#2c67ed]/60 transition-all duration-300 backdrop-blur-sm group-hover:shadow-[0_0_20px_rgba(44,103,237,0.25)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#0369a1]/30 text-sky-300 border border-[#0284c7]/40">
                        {exp.type}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-[#38bdf8]" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {exp.role}
                    </h4>
                    <div className="text-sm font-semibold text-[#60a5fa] mt-0.5">
                      {exp.company}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 font-light mt-2.5 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    <div className="mt-3 space-y-1.5">
                      {exp.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#38bdf8] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-[#2c67ed]/15">
                      {exp.tech.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md bg-[#0a1537] text-[11px] font-mono text-slate-300 border border-[#2c67ed]/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>

      {/* CV Modal Preview */}
      <AnimatePresence>
        {cvModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCvModalOpen(false)}
              className="fixed inset-0 bg-[#02050e]/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              className="relative w-full max-w-3xl bg-[#070e24] border border-[#2c67ed]/60 rounded-3xl shadow-[0_0_55px_rgba(44,103,237,0.5)] overflow-hidden z-10 my-8"
            >
              <div className="p-4 sm:p-5 border-b border-[#2c67ed]/30 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-300" />
                  <h3 className="font-bold text-white text-base">Curriculum Vitae (CV) - {personalInfo.name}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={personalInfo.cvFile}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-[#0c1840] border border-[#2c67ed]/40 text-cyan-200 hover:text-white text-xs flex items-center gap-1"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="hidden sm:inline">Buka Tab Baru</span>
                  </a>
                  <button
                    onClick={() => setCvModalOpen(false)}
                    className="p-1.5 rounded-lg bg-[#0c1840] border border-[#2c67ed]/40 text-slate-300 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-4 bg-[#02050e] max-h-[75vh] overflow-y-auto flex justify-center">
                <img
                  src={personalInfo.cvFile}
                  alt="CV Sarifah Elizabeth Simamora"
                  className="w-full max-w-2xl h-auto rounded-lg shadow-lg"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AboutMeSection;
