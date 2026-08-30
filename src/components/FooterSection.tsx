import { ArrowUp, Heart, MessageCircle } from 'lucide-react';
import SocialLinksBar from './SocialLinksBar';
import { useLanguage } from '../context/LanguageContext';
import { socialLinks } from '../i18n/translations';

interface FooterSectionProps {
  onContactClick: () => void;
}

export default function FooterSection({ onContactClick }: FooterSectionProps) {
  const { t, isRTL } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#080808] border-t border-white/10 text-[#D7E2EA] px-4 sm:px-8 md:px-12 py-12 sm:py-16 relative z-20">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-8">
        {/* Top Branding */}
        <div className="flex flex-col items-center gap-3">
          <h3 className="hero-heading text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t.hero.greeting}
          </h3>
          <p className="text-xs sm:text-sm text-[#D7E2EA]/70 max-w-md">
            {t.hero.badge} • {socialLinks.email}
          </p>
        </div>

        {/* Social Links Full Grid / Pills */}
        <div className="w-full max-w-2xl">
          <SocialLinksBar variant="pills" className="justify-center" />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={socialLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            <span>واتساب: {socialLinks.whatsappDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onContactClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>{t.nav.contact}</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-white transition-transform hover:-translate-y-1 cursor-pointer"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-6 border-t border-white/10 w-full flex flex-col sm:flex-row items-center justify-between text-xs text-[#D7E2EA]/50 gap-2">
          <p className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} Yaz Salaq. Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>in Palestine.</span>
          </p>
          <p className="font-mono">{socialLinks.email}</p>
        </div>
      </div>
    </footer>
  );
}
