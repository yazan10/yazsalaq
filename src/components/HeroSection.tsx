import React from 'react';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import ContactButton from './ContactButton';
import LanguageSelector from './LanguageSelector';
import SocialLinksBar from './SocialLinksBar';
import { useLanguage } from '../context/LanguageContext';
import { socialLinks } from '../i18n/translations';
import { MessageCircle } from 'lucide-react';

interface HeroSectionProps {
  onContactClick: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function HeroSection({ onContactClick, onNavigate }: HeroSectionProps) {
  const { t, isRTL } = useLanguage();

  const navLinks = [
    { label: t.nav.about, target: 'about' },
    { label: t.nav.services, target: 'services' },
    { label: t.nav.projects, target: 'projects' },
    { label: t.nav.contact, target: 'contact', isAction: true },
  ];

  const handleNavClick = (e: React.MouseEvent, target: string, isAction?: boolean) => {
    e.preventDefault();
    if (isAction) {
      onContactClick();
    } else {
      onNavigate(target);
    }
  };

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col justify-start md:justify-between overflow-x-clip bg-[#0C0C0C]">
      {/* Top Navbar */}
      <FadeIn
        delay={0}
        y={-20}
        duration={0.7}
        className="w-full px-3 sm:px-6 md:px-10 pt-4 sm:pt-6 md:pt-8 z-30"
        as="nav"
      >
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          {/* Navigation Links */}
          <div className="flex items-center gap-3 sm:gap-6 md:gap-8 flex-wrap">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => handleNavClick(e, link.target, link.isAction)}
                className="text-[#D7E2EA] font-semibold uppercase tracking-wider text-xs sm:text-sm md:text-base lg:text-[1.2rem] hover:text-white hover:opacity-80 transition-all duration-200 cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Controls: Social Bar + Language Selector */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden sm:block">
              <SocialLinksBar variant="minimal" />
            </div>
            <LanguageSelector />
          </div>
        </div>
      </FadeIn>

      {/* Hero Heading (Yazan Greeting) - positioned in FRONT of the 3D character */}
      <div className="w-full overflow-hidden flex flex-col items-center justify-center relative z-10 pointer-events-none px-3 sm:px-4 py-2 sm:py-4 mt-3 sm:mt-5 md:my-auto">
        <FadeIn delay={0.15} y={40} duration={0.8} className="w-full text-center">
          {/* Identity Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm text-[#D7E2EA] font-semibold mb-3 sm:mb-4 pointer-events-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{t.hero.badge}</span>
          </div>

          <h1
            style={{ fontSize: 'clamp(2.4rem, 11vw, 14rem)', lineHeight: 1.12 }}
            className={`hero-heading font-black tracking-tight text-center select-none w-full max-w-7xl mx-auto px-2 ${
              isRTL ? 'font-black' : 'uppercase'
            }`}
          >
            {t.hero.greeting}
          </h1>
        </FadeIn>
      </div>

      {/* Hero Portrait (Center absolute with Magnet) - BEHIND the text */}
      <div className="absolute left-1/2 -translate-x-1/2 z-0 bottom-16 sm:bottom-10 md:bottom-0 pointer-events-auto">
        <FadeIn delay={0.5} y={30} duration={0.9}>
          <Magnet
            padding={120}
            strength={2.5}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="flex items-center justify-center"
          >
            <img
              src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
              alt={t.hero.characterAlt}
              className="w-[200px] sm:w-[300px] md:w-[390px] lg:w-[470px] h-auto object-contain select-none pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
              draggable={false}
              loading="eager"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="w-full mt-auto px-3 sm:px-6 md:px-10 pb-5 sm:pb-8 md:pb-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 sm:gap-4 relative z-20">
        {/* Subtitle text */}
        <FadeIn delay={0.35} y={20} duration={0.7} className="max-w-[280px] sm:max-w-[320px] md:max-w-[420px]">
          <p
            style={{ fontSize: 'clamp(0.8rem, 1.2vw, 1.05rem)' }}
            className="text-[#D7E2EA] font-medium leading-relaxed select-none text-start opacity-90"
          >
            {t.hero.subtitle}
          </p>
        </FadeIn>

        {/* Action Buttons: WhatsApp & Contact */}
        <FadeIn delay={0.45} y={20} duration={0.7} className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          <a
            href={socialLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 sm:py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.hero.whatsappButton}</span>
          </a>

          <ContactButton onClick={onContactClick} label={t.hero.contactButton} />
        </FadeIn>
      </div>
    </section>
  );
}
