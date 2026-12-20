import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Award, Calendar, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';

const CertificateModal = ({ cert, onClose }) => {
  if (!cert) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#02050e]/90 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-[#070e24] border border-[#2c67ed]/60 rounded-3xl shadow-[0_0_55px_rgba(44,103,237,0.5)] overflow-hidden z-10 my-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#050b1d]/85 border border-[#2c67ed]/50 text-slate-200 hover:text-white hover:border-[#2c67ed] shadow-[0_0_15px_rgba(44,103,237,0.4)] transition-colors"
            aria-label="Tutup Sertifikat"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Certificate Image Preview Box */}
          <div className="relative w-full bg-[#030714] p-4 sm:p-6 flex items-center justify-center border-b border-[#2c67ed]/30">
            <div className="relative max-h-[380px] w-full rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(44,103,237,0.3)] border border-[#2c67ed]/40 bg-white">
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-auto max-h-[380px] object-contain mx-auto block"
              />
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6 sm:p-8 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#2c67ed]/25 text-cyan-300 border border-[#2c67ed]/50">
                  {cert.issuer}
                </span>
                {cert.learningHours && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono text-emerald-300 bg-emerald-950/40 border border-emerald-500/30 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{cert.learningHours}</span>
                  </span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {cert.title}
              </h3>
            </div>

            {/* Credential Details Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-[#0a1537] border border-[#2c67ed]/25">
                <span className="text-slate-400 block mb-1">Tanggal Terbit:</span>
                <span className="text-white font-bold text-sm">{cert.issueDate}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0a1537] border border-[#2c67ed]/25">
                <span className="text-slate-400 block mb-1">Masa Berlaku:</span>
                <span className="text-white font-bold text-sm">{cert.expiryDate}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0a1537] border border-[#2c67ed]/25 col-span-2">
                <span className="text-slate-400 block mb-1">ID Kredensial Resmi:</span>
                <span className="text-cyan-300 font-bold text-sm tracking-wide">{cert.credentialId}</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Materi & Kompetensi yang Divalidasi</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-[#0e1d4d] border border-[#2c67ed]/35 text-xs text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Action */}
            <div className="pt-3 border-t border-[#2c67ed]/20">
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#2c67ed] to-[#3b82f6] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(44,103,237,0.6)] hover:shadow-[0_0_35px_rgba(44,103,237,0.9)] transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Buka Verifikasi Resmi ({cert.issuer})</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CertificateModal;
