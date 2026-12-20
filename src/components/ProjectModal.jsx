import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Sparkles, Layers, CheckCircle } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#02050e]/85 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-[#070e24] border border-[#2c67ed]/60 rounded-3xl shadow-[0_0_50px_rgba(44,103,237,0.45)] overflow-hidden z-10"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#050b1d]/80 border border-[#2c67ed]/40 text-slate-300 hover:text-white hover:border-[#2c67ed] transition-colors"
            aria-label="Tutup Modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Project Preview Image */}
          <div className="relative h-56 sm:h-72 w-full overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070e24] via-[#070e24]/40 to-transparent" />
            
            <div className="absolute bottom-4 left-6 right-6">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#2c67ed]/80 text-white border border-[#38bdf8]/50 shadow-[0_0_15px_rgba(44,103,237,0.6)]">
                {project.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 drop-shadow-md">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Deskripsi Proyek</span>
              </h4>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                {project.fullDescription || project.description}
              </p>
            </div>

            {/* Tech Stack List */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2.5 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                <span>Teknologi yang Digunakan</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl bg-[#0c1840] border border-[#2c67ed]/35 text-xs font-mono text-cyan-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-[#2c67ed]/20 flex flex-wrap items-center gap-3">
              {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[140px] px-5 py-3 rounded-xl bg-gradient-to-r from-[#2c67ed] to-[#3b82f6] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(44,103,237,0.6)] hover:shadow-[0_0_30px_rgba(44,103,237,0.9)] transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Lihat Live Demo</span>
              </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-[#0a1435] border border-[#2c67ed]/40 text-slate-200 hover:text-white hover:border-[#2c67ed] font-medium text-sm flex items-center justify-center gap-2 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
