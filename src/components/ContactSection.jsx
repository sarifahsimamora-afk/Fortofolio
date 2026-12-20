import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Send, 
  MapPin, 
  Phone,
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Github, 
  Linkedin, 
  Instagram, 
  ExternalLink,
  AlertCircle,
  Copy,
  Check,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo, socialLinks } from '../data/portfolioData';

const iconMap = {
  Github,
  Linkedin,
  Instagram,
  Phone,
  Mail
};

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  // Isi dengan endpoint Formspree (https://formspree.io) setelah daftar, contoh: 'https://formspree.io/f/xxxxxxx'.
  // Jika dikosongkan (''), pesan dibuka lewat aplikasi email pengunjung (mailto) ke personalInfo.email.
  const FORM_ENDPOINT = '';

  const celebrate = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2c67ed', '#38bdf8', '#60a5fa', '#ffffff', '#1e48cb']
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Harap isi semua kolom wajib!');
      return;
    }

    setErrorMessage('');
    setStatus('submitting');

    const subject = formData.subject.trim() || 'Pesan dari portofolio';

    if (FORM_ENDPOINT) {
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject,
            message: formData.message,
            _subject: subject
          })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus('success');
        celebrate();
      } catch (err) {
        console.error(err);
        setStatus('idle');
        setErrorMessage('Pesan belum terkirim. Coba lagi, atau hubungi langsung lewat email.');
      }
      return;
    }

    // Fallback: membuka aplikasi email pengunjung dengan pesan yang sudah terisi
    const body = `Nama: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('success');
    celebrate();
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setStatus('idle');
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 z-10">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a1840] border border-[#2c67ed]/40 text-xs font-mono text-cyan-300 mb-3"
          >
            <Mail className="w-3.5 h-3.5 text-cyan-400" />
            <span>TRANSMISI KOSMIK</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Hubungi <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60a5fa] via-[#38bdf8] to-[#2c67ed]">Saya</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base mt-3"
          >
            Tertarik menawarkan kesempatan magang, proyek kolaborasi web/mobile, atau diskusi teknologi? Pintu komunikasi selalu terbuka!
          </motion.p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Info & Social Media Links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-[#070e24]/85 border border-[#2c67ed]/35 backdrop-blur-xl shadow-[0_0_30px_rgba(44,103,237,0.25)] space-y-6">
              
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Mari Terhubung!</h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Saya sedang aktif mencari kesempatan <strong>magang di bidang teknologi informasi</strong> untuk menerapkan keahlian full-stack web dan mobile.
                </p>
              </div>

              {/* Email Card with Copy button */}
              <div className="p-4 rounded-2xl bg-[#091438] border border-[#2c67ed]/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl bg-[#0f2156] border border-[#2c67ed]/50 flex items-center justify-center text-cyan-300 shrink-0">
                    <Mail className="w-5 h-5 text-[#38bdf8]" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase">Surel Kontak:</span>
                    <span className="text-xs sm:text-sm font-semibold text-white truncate block">
                      {personalInfo.email}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl bg-[#142a6c] hover:bg-[#2c67ed] text-cyan-200 hover:text-white transition-all shrink-0"
                  title="Salin Alamat Email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Status info items */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <Phone className="w-4 h-4 text-[#25d366] shrink-0" />
                  <span>WhatsApp / HP: <strong className="text-white">{personalInfo.phone}</strong></span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <MapPin className="w-4 h-4 text-[#38bdf8] shrink-0" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <Clock className="w-4 h-4 text-[#38bdf8] shrink-0" />
                  <span>Waktu Balas: Cepat & Responsif</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-emerald-300 font-medium">Status: {personalInfo.status}</span>
                </div>
              </div>

              {/* Direct CV Download Link */}
              <div className="p-3.5 rounded-xl bg-[#0b173d] border border-[#2c67ed]/40 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-cyan-300" />
                  <span className="text-xs font-medium text-slate-200">Curriculum Vitae (CV)</span>
                </div>
                <a
                  href={personalInfo.cvFile}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 rounded-lg bg-[#2c67ed] text-white text-xs font-semibold hover:bg-[#1d48e0] shadow-[0_0_10px_rgba(44,103,237,0.5)] transition-all flex items-center gap-1"
                >
                  <span>Buka CV</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Social Media Links with Blue Glow */}
              <div className="pt-4 border-t border-[#2c67ed]/20">
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 block mb-3">
                  SALURAN KOMUNIKASI RESMI
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {socialLinks.map((social, idx) => {
                    const Icon = iconMap[social.icon] || ExternalLink;
                    return (
                      <a
                        key={idx}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 rounded-xl bg-[#091333] border border-[#2c67ed]/25 hover:border-[#2c67ed] hover:bg-[#0e1d4b] hover:shadow-[0_0_20px_rgba(44,103,237,0.45)] flex items-center justify-between text-xs transition-all duration-300 group"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 text-[#60a5fa] group-hover:text-cyan-300 transition-colors" />
                          <span className="font-semibold text-slate-200 group-hover:text-white">
                            {social.name}
                          </span>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    );
                  })}
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Interactive Cosmic Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-[#070e24]/85 border border-[#2c67ed]/35 backdrop-blur-xl shadow-[0_0_35px_rgba(44,103,237,0.25)] relative overflow-hidden">
              
              {/* Outer decorative glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#2c67ed]/10 rounded-full blur-3xl pointer-events-none" />

              <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                <span>Kirim Pesan Langsung</span>
                <Sparkles className="w-4 h-4 text-cyan-300" />
              </h3>
              <p className="text-xs text-slate-400 mb-6 font-light">
                Isi form di bawah untuk mengirim pesan langsung kepada Sarifah Elizabeth Simamora.
              </p>

              {errorMessage && (
                <div className="mb-5 p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#0f2868] border border-cyan-400 mx-auto flex items-center justify-center text-cyan-300 shadow-[0_0_30px_rgba(56,189,248,0.7)]">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">Pesan Berhasil Terkirim!</h4>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed font-light">
                    Terima kasih telah menghubungi! Pesan Anda telah diterima dan akan segera saya balas melalui email atau WhatsApp.
                  </p>
                  <button
                    onClick={resetForm}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-[#0e1d4b] border border-[#2c67ed] text-white text-xs font-semibold hover:bg-[#2c67ed] transition-all shadow-[0_0_15px_rgba(44,103,237,0.4)]"
                  >
                    Kirim Pesan Lainnya
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name field */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 block">
                        Nama Lengkap <span className="text-[#38bdf8]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Contoh: HR Manager / Kolaborator"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#081230] border border-[#2c67ed]/30 focus:border-[#2c67ed] focus:shadow-[0_0_20px_rgba(44,103,237,0.5)] text-sm text-white placeholder-slate-500 focus:outline-none transition-all"
                      />
                    </div>

                    {/* Email field */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 block">
                        Alamat Email <span className="text-[#38bdf8]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="nama@perusahaan.com"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-[#081230] border border-[#2c67ed]/30 focus:border-[#2c67ed] focus:shadow-[0_0_20px_rgba(44,103,237,0.5)] text-sm text-white placeholder-slate-500 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 block">
                      Subjek / Topik
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Peluang Magang IT / Proyek Pembuatan Aplikasi"
                      className="w-full px-4 py-3 rounded-xl bg-[#081230] border border-[#2c67ed]/30 focus:border-[#2c67ed] focus:shadow-[0_0_20px_rgba(44,103,237,0.5)] text-sm text-white placeholder-slate-500 focus:outline-none transition-all"
                    />
                  </div>

                  {/* Message field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 block">
                      Isi Pesan <span className="text-[#38bdf8]">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tuliskan pesan, tawaran magang, atau kebutuhan proyek Anda di sini..."
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#081230] border border-[#2c67ed]/30 focus:border-[#2c67ed] focus:shadow-[0_0_20px_rgba(44,103,237,0.5)] text-sm text-white placeholder-slate-500 focus:outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#2c67ed] via-[#1e48cb] to-[#3b82f6] hover:from-[#1d48e0] hover:to-[#2c67ed] shadow-[0_0_25px_rgba(44,103,237,0.65)] hover:shadow-[0_0_35px_rgba(44,103,237,0.9)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {status === 'submitting' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Mengirim Pesan...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-cyan-200" />
                        <span>Kirim Pesan Sekarang</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
