import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  Award, 
  Cpu, 
  ExternalLink, 
  Github, 
  Eye, 
  Sparkles, 
  Filter, 
  Calendar, 
  Clock,
  Layers, 
  ChevronRight,
  Code2,
  Server,
  Layout,
  CheckCircle2
} from 'lucide-react';
import { projects, certificates, techStack } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import CertificateModal from './CertificateModal';
import { TechLogo } from './TechLogos';

const categoryIcons = {
  "Bahasa Pemrograman": Code2,
  "Framework & Tools": Layout,
  "Database & Cloud": Server
};

const PortfolioSection = () => {
  const [activeTab, setActiveTab] = useState('techstack'); // can easily switch
  const [projectFilter, setProjectFilter] = useState('Semua');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);

  const filterOptions = ['Semua', 'Web App', 'Fullstack'];

  const filteredProjects = projectFilter === 'Semua' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase() === projectFilter.toLowerCase());

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 z-10">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a1840] border border-[#2c67ed]/40 text-xs font-mono text-cyan-300 mb-3"
          >
            <Rocket className="w-3.5 h-3.5 text-cyan-400" />
            <span>KARYA & KOMPETENSI TERVERIFIKASI</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Galeri <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60a5fa] via-[#38bdf8] to-[#2c67ed]">Portofolio</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base mt-3"
          >
            Keahlian teknologi dengan logo resmi, sertifikat industri terverifikasi, dan proyek nyata.
          </motion.p>
        </div>

        {/* Main Tab Navigation Buttons */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-[#08122d]/90 border border-[#2c67ed]/35 backdrop-blur-xl shadow-[0_0_25px_rgba(44,103,237,0.25)] flex-wrap justify-center">
            
            <button
              onClick={() => setActiveTab('techstack')}
              className={`relative px-4 py-2.5 sm:px-7 sm:py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'techstack'
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {activeTab === 'techstack' && (
                <motion.div
                  layoutId="portfolioActiveTab"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#2c67ed] to-[#1e48cb] shadow-[0_0_20px_rgba(44,103,237,0.7)]"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-300" />
                <span>Tech Stack</span>
              </span>
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              className={`relative px-4 py-2.5 sm:px-7 sm:py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'projects'
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {activeTab === 'projects' && (
                <motion.div
                  layoutId="portfolioActiveTab"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#2c67ed] to-[#1e48cb] shadow-[0_0_20px_rgba(44,103,237,0.7)]"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Rocket className="w-4 h-4 text-cyan-300" />
                <span>Projects ({projects.length})</span>
              </span>
            </button>

            <button
              onClick={() => setActiveTab('certificates')}
              className={`relative px-4 py-2.5 sm:px-7 sm:py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'certificates'
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {activeTab === 'certificates' && (
                <motion.div
                  layoutId="portfolioActiveTab"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#2c67ed] to-[#1e48cb] shadow-[0_0_20px_rgba(44,103,237,0.7)]"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Award className="w-4 h-4 text-cyan-300" />
                <span>Certificates ({certificates.length})</span>
              </span>
            </button>
          </div>
        </div>

        {/* Tab Content 1: TECH STACK (With Authentic Official Tech Logos) */}
        {activeTab === 'techstack' && (
          <motion.div
            key="stack-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-12"
          >
            {techStack.map((category, catIdx) => {
              const CategoryIcon = categoryIcons[category.category] || Cpu;
              return (
                <div key={catIdx} className="space-y-5">
                  {/* Category Title */}
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#0c1945] border border-[#2c67ed]/50 text-cyan-300 shadow-[0_0_15px_rgba(44,103,237,0.3)]">
                      <CategoryIcon className="w-5 h-5 text-[#38bdf8]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white tracking-wide">
                        {category.category}
                      </h3>
                      <p className="text-xs text-slate-400">Teknologi resmi yang dikuasai dan diimplementasikan</p>
                    </div>
                  </div>

                  {/* Skills Grid with Authentic Official Logos */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {category.skills.map((skill, sIdx) => (
                      <motion.div
                        key={sIdx}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: sIdx * 0.04 }}
                        className={`p-5 rounded-2xl bg-[#070e24]/85 border backdrop-blur-md transition-all duration-300 group hover:-translate-y-1 ${
                          skill.highlight
                            ? 'border-[#2c67ed]/50 shadow-[0_0_20px_rgba(44,103,237,0.25)] hover:shadow-[0_0_30px_rgba(44,103,237,0.55)] hover:border-[#2c67ed]'
                            : 'border-[#2c67ed]/25 hover:border-[#2c67ed]/60 hover:shadow-[0_0_20px_rgba(44,103,237,0.3)]'
                        }`}
                      >
                        {/* Header with Official Logo, Title, and Badge */}
                        <div className="flex items-center justify-between gap-3 mb-2.5">
                          <div className="flex items-center gap-3 overflow-hidden">
                            {/* Official Tech Brand Logo */}
                            <TechLogo name={skill.name} />
                            
                            <div className="overflow-hidden">
                              <h4 className="font-bold text-white text-base group-hover:text-cyan-200 transition-colors leading-tight truncate">
                                {skill.name}
                              </h4>
                            </div>
                          </div>

                          <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#0d1c44] text-cyan-300 border border-[#2c67ed]/40 shrink-0">
                            {skill.level}
                          </span>
                        </div>

                        {/* Skill description */}
                        <p className="text-xs text-slate-300/90 font-light mb-3.5 leading-relaxed pl-11">
                          {skill.desc}
                        </p>

                        {/* Progress Bar with Cosmic Glow */}
                        <div className="space-y-1 pt-1 border-t border-[#2c67ed]/15">
                          <div className="flex justify-between text-[10px] font-mono text-slate-400">
                            <span>Tingkat Penguasaan</span>
                            <span className="text-cyan-300 font-bold">{skill.percent}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-[#081335] rounded-full overflow-hidden p-[1px]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.percent}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                              className="h-full rounded-full bg-gradient-to-r from-[#2c67ed] via-[#38bdf8] to-[#60a5fa] shadow-[0_0_10px_rgba(44,103,237,0.8)]"
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}

        {/* Tab Content 2: PROJECTS */}
        {activeTab === 'projects' && (
          <motion.div
            key="projects-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1 mr-2">
                <Filter className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>Filter:</span>
              </span>
              {filterOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setProjectFilter(opt)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all ${
                    projectFilter === opt
                      ? 'bg-[#2c67ed] text-white shadow-[0_0_15px_rgba(44,103,237,0.6)] border border-cyan-400/40'
                      : 'bg-[#091333] text-slate-400 hover:text-white border border-[#2c67ed]/20'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="group relative rounded-2xl bg-[#070e24]/85 border border-[#2c67ed]/30 hover:border-[#2c67ed] shadow-[0_0_20px_rgba(44,103,237,0.2)] hover:shadow-[0_0_35px_rgba(44,103,237,0.45)] backdrop-blur-md overflow-hidden transition-all duration-300 flex flex-col"
                >
                  {/* Image Banner */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070e24] via-transparent to-transparent" />
                    
                    {/* Category Tag */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-[#06102c]/90 text-cyan-300 border border-[#2c67ed]/40 shadow-sm backdrop-blur-sm">
                        {project.category}
                      </span>
                    </div>

                    {/* Quick View Button on Image */}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="absolute inset-0 bg-[#02050e]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-medium text-xs backdrop-blur-xs"
                      aria-label="Lihat Detail Proyek"
                    >
                      <Eye className="w-4 h-4 text-cyan-300" />
                      <span>Lihat Detail Lengkap</span>
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 font-light mt-2 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-5 space-y-4">
                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md bg-[#0c1840] text-[11px] font-mono text-cyan-200/90 border border-[#2c67ed]/25"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 3 && (
                          <span className="px-1.5 py-0.5 rounded-md bg-[#0c1840] text-[10px] font-mono text-slate-400">
                            +{project.tags.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Card Action Links */}
                      <div className="pt-3 border-t border-[#2c67ed]/20 flex items-center justify-between">
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="text-xs font-semibold text-cyan-300 hover:text-white flex items-center gap-1 group/btn"
                        >
                          <span>Detail</span>
                          <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                        </button>

                        <div className="flex items-center gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-lg bg-[#0b1638] text-slate-300 hover:text-white hover:border-[#2c67ed] border border-[#2c67ed]/30 transition-all"
                            aria-label="GitHub Code"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                          {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#2c67ed] to-[#3b82f6] text-white text-xs font-semibold flex items-center gap-1 shadow-[0_0_10px_rgba(44,103,237,0.5)] hover:shadow-[0_0_18px_rgba(44,103,237,0.8)] transition-all"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Demo</span>
                          </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tab Content 3: CERTIFICATES (With Real Certificate Images) */}
        {activeTab === 'certificates' && (
          <motion.div
            key="certs-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <span className="text-xs font-mono text-cyan-300 bg-[#0d1a45] px-3.5 py-1 rounded-full border border-[#2c67ed]/40">
                ✨ 8 Sertifikat Resmi (Dicoding, AWS, Google Developers, IBM) — Tanpa Duplikasi
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {certificates.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="group relative rounded-2xl bg-[#070e24]/90 border border-[#2c67ed]/35 hover:border-[#2c67ed] shadow-[0_0_20px_rgba(44,103,237,0.2)] hover:shadow-[0_0_35px_rgba(44,103,237,0.5)] backdrop-blur-md overflow-hidden transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Real Certificate Image Preview */}
                  <div className="relative h-48 sm:h-52 w-full bg-[#030612] overflow-hidden p-2.5 border-b border-[#2c67ed]/20">
                    <div className="relative w-full h-full rounded-xl overflow-hidden bg-white/95">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070e24]/60 via-transparent to-transparent pointer-events-none" />
                    </div>

                    {/* Quick View Button on Image */}
                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="absolute inset-0 bg-[#02050e]/65 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-medium text-xs backdrop-blur-xs"
                      aria-label="Lihat Sertifikat Lengkap"
                    >
                      <Eye className="w-4 h-4 text-cyan-300" />
                      <span>Perbesar Sertifikat</span>
                    </button>
                  </div>

                  {/* Header with Issuer */}
                  <div className="p-5 pb-3">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#2c67ed]/25 text-cyan-300 border border-[#2c67ed]/40">
                        {cert.issuer}
                      </span>
                      {cert.learningHours && (
                        <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30">
                          {cert.learningHours}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug">
                      {cert.title}
                    </h3>

                    <div className="mt-2 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                      <span>ID: <strong className="text-slate-300">{cert.credentialId}</strong></span>
                      <span>{cert.issueDate}</span>
                    </div>

                    {/* Skills tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {cert.skills.slice(0, 3).map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded-md bg-[#0b1638] text-[10px] font-mono text-slate-300 border border-[#2c67ed]/20"
                        >
                          {skill}
                        </span>
                      ))}
                      {cert.skills.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded-md bg-[#0b1638] text-[10px] font-mono text-slate-400">
                          +{cert.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="p-5 pt-3 border-t border-[#2c67ed]/15 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Terverifikasi</span>
                    </span>

                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#0c1840] hover:bg-[#2c67ed] text-white text-xs font-semibold flex items-center gap-1.5 border border-[#2c67ed]/40 hover:border-transparent transition-all shadow-[0_0_12px_rgba(44,103,237,0.3)]"
                    >
                      <Eye className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Lihat Gambar</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

      </div>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};

export default PortfolioSection;
