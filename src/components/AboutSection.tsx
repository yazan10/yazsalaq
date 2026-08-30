import FadeIn from './FadeIn';
import AnimatedText from './AnimatedText';
import ContactButton from './ContactButton';
import SocialLinksBar from './SocialLinksBar';
import { useLanguage } from '../context/LanguageContext';
import { socialLinks } from '../i18n/translations';
import { MessageCircle } from 'lucide-react';

interface AboutSectionProps {
  onContactClick: () => void;
}

export default function AboutSection({ onContactClick }: AboutSectionProps) {
  const { t, isRTL } = useLanguage();

  return (
    <section
      id="about"
      className="relative min-h-[90vh] bg-[#0C0C0C] px-3 sm:px-8 md:px-10 py-16 sm:py-24 md:py-32 flex flex-col justify-center items-center text-center overflow-hidden"
    >
      {/* 4 Corner Info Badges */}
      {/* Top-Left Badge */}
      <div className="absolute top-[2%] sm:top-[5%] left-[2%] sm:left-[4%] md:left-[6%] z-0 select-none hidden sm:block">
        <FadeIn delay={0.1} x={-40} y={0} duration={0.9}>
          <div className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-xl text-xs sm:text-sm font-bold text-[#D7E2EA]/90 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{t.about.pills.tl}</span>
          </div>
        </FadeIn>
      </div>

      {/* Bottom-Left Badge */}
      <div className="absolute bottom-[3%] sm:bottom-[6%] left-[2%] sm:left-[4%] md:left-[6%] z-0 select-none hidden sm:block">
        <FadeIn delay={0.25} x={-40} y={0} duration={0.9}>
          <div className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-xl text-xs sm:text-sm font-bold text-[#D7E2EA]/90 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-400" />
            <span>{t.about.pills.bl}</span>
          </div>
        </FadeIn>
      </div>

      {/* Top-Right Badge */}
      <div className="absolute top-[2%] sm:top-[5%] right-[2%] sm:right-[4%] md:right-[6%] z-0 select-none hidden sm:block">
        <FadeIn delay={0.15} x={40} y={0} duration={0.9}>
          <div className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-xl text-xs sm:text-sm font-bold text-[#D7E2EA]/90 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>{t.about.pills.tr}</span>
          </div>
        </FadeIn>
      </div>

      {/* Bottom-Right Badge */}
      <div className="absolute bottom-[3%] sm:bottom-[6%] right-[2%] sm:right-[4%] md:right-[6%] z-0 select-none hidden sm:block">
        <FadeIn delay={0.3} x={40} y={0} duration={0.9}>
          <div className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-xl text-xs sm:text-sm font-bold text-[#D7E2EA]/90 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            <span>{t.about.pills.br}</span>
          </div>
        </FadeIn>
      </div>

      {/* Center Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center justify-center w-full">
        {/* Mobile Pills Grid */}
        <div className="grid grid-cols-2 gap-2 w-full mb-6 sm:hidden">
          <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-[#D7E2EA] truncate">
            {t.about.pills.tl}
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-[#D7E2EA] truncate">
            {t.about.pills.tr}
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-[#D7E2EA] truncate">
            {t.about.pills.bl}
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] font-bold text-[#D7E2EA] truncate">
            {t.about.pills.br}
          </div>
        </div>

        {/* Heading */}
        <FadeIn delay={0} y={40} duration={0.8} className="w-full">
          <h2
            style={{ fontSize: 'clamp(2.3rem, 9vw, 140px)', lineHeight: 1.15 }}
            className={`hero-heading font-black tracking-tight text-center select-none ${
              isRTL ? '' : 'uppercase'
            }`}
          >
            {t.about.heading}
          </h2>
        </FadeIn>

        {/* Animated Paragraph with scroll word reveal */}
        <div className="mt-6 sm:mt-10 md:mt-14 w-full flex justify-center px-2 sm:px-4">
          <AnimatedText
            text={t.about.bio}
            style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.35rem)', lineHeight: 1.85 }}
            className="text-[#D7E2EA] font-medium text-center max-w-[700px] select-none"
          />
        </div>

        {/* Social Accounts Pills */}
        <div className="mt-8 sm:mt-12 flex justify-center w-full">
          <SocialLinksBar variant="pills" />
        </div>

        {/* Action Buttons */}
        <div className="mt-8 sm:mt-12 flex items-center justify-center gap-3 flex-wrap">
          <a
            href={socialLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>واتساب مباشر / WhatsApp</span>
          </a>

          <FadeIn delay={0.2} y={20} duration={0.7}>
            <ContactButton onClick={onContactClick} label={t.about.contactButton} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
