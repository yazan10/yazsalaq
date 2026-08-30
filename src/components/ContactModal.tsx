import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Check, Copy, MessageCircle } from 'lucide-react';
import ContactButton from './ContactButton';
import SocialLinksBar from './SocialLinksBar';
import { useLanguage } from '../context/LanguageContext';
import { socialLinks } from '../i18n/translations';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const { t, isRTL } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const cm = t.contactModal;
  const email = cm.email;
  const phone = cm.phone;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(socialLinks.whatsappDisplay);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
      onClose();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] sm:rounded-[36px] bg-[#121212] border-2 border-[#D7E2EA]/30 p-5 sm:p-8 shadow-2xl text-[#D7E2EA] z-10 my-6 ${
              isRTL ? 'text-right' : 'text-left'
            }`}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className={`absolute top-5 ${
                isRTL ? 'left-5' : 'right-5'
              } w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-[#D7E2EA] transition-colors cursor-pointer z-20`}
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="mb-6 pr-8 rtl:pr-0 rtl:pl-8">
              <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold">
                {cm.tag}
              </span>
              <h3 className="hero-heading text-2xl sm:text-3xl font-black tracking-tight mt-1 leading-snug">
                {cm.title}
              </h3>
              <p className="text-xs sm:text-sm font-normal text-[#D7E2EA]/75 mt-2 leading-relaxed">
                {cm.description}
              </p>
            </div>

            {/* Quick Contact Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {/* WhatsApp Direct Chat */}
              <a
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 sm:p-3.5 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 transition-all duration-200 group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/30 flex items-center justify-center text-emerald-300">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col text-start">
                    <span className="text-xs font-bold">{cm.whatsappDirect}</span>
                    <span className="text-[11px] font-mono text-emerald-200/80">{phone}</span>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-emerald-500/20 text-emerald-200">
                  واتساب ↗
                </span>
              </a>

              {/* Email Copy Box */}
              <div className="flex items-center justify-between p-3 sm:p-3.5 rounded-2xl bg-white/5 border border-white/10 gap-2">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="w-8 h-8 rounded-full bg-[#7621B0]/30 shrink-0 flex items-center justify-center text-white">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-mono text-[#D7E2EA] truncate">{email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold tracking-wider shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">{cm.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{cm.copy}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* All Social Accounts Section */}
            <div className="mb-6">
              <span className="block text-xs uppercase tracking-wider font-bold text-[#D7E2EA]/60 mb-3">
                {cm.socialsHeading}
              </span>
              <SocialLinksBar variant="full" />
            </div>

            {/* Direct Message Form */}
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center flex flex-col items-center justify-center gap-3"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                  <Check className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold uppercase">{cm.successTitle}</h4>
                <p className="text-sm text-[#D7E2EA]/75 max-w-xs leading-relaxed">
                  {cm.successDesc}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 pt-2 border-t border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#D7E2EA]/70 mb-1.5">
                      {cm.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={cm.namePlaceholder}
                      className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:outline-none focus:border-[#BBCCD7] transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-[#D7E2EA]/70 mb-1.5">
                      {cm.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={cm.emailPlaceholder}
                      className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:outline-none focus:border-[#BBCCD7] transition-colors text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#D7E2EA]/70 mb-1.5">
                    {cm.messageLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={cm.messagePlaceholder}
                    className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:outline-none focus:border-[#BBCCD7] transition-colors text-sm resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <ContactButton label={cm.sendButton} className="w-full sm:w-auto" />
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
