import { 
  Linkedin, 
  Twitter, 
  Send, 
  Facebook, 
  Instagram, 
  Mail, 
  Phone
} from 'lucide-react';
import { socialLinks } from '../i18n/translations';

interface SocialLinksBarProps {
  className?: string;
  variant?: 'minimal' | 'full' | 'pills';
}

export default function SocialLinksBar({ className = '', variant = 'minimal' }: SocialLinksBarProps) {
  const items = [
    {
      name: 'WhatsApp',
      href: socialLinks.whatsapp,
      icon: Phone,
      color: 'hover:bg-emerald-500/20 hover:text-emerald-400 hover:border-emerald-500/40 text-emerald-400',
      badge: socialLinks.whatsappDisplay,
    },
    {
      name: 'LinkedIn',
      href: socialLinks.linkedin,
      icon: Linkedin,
      color: 'hover:bg-blue-600/20 hover:text-blue-400 hover:border-blue-500/40 text-blue-400',
      badge: 'Yaz Salaq',
    },
    {
      name: 'X (Twitter)',
      href: socialLinks.twitter,
      icon: Twitter,
      color: 'hover:bg-white/20 hover:text-white hover:border-white/40 text-white',
      badge: '@yazsalaq',
    },
    {
      name: 'Telegram',
      href: socialLinks.telegram,
      icon: Send,
      color: 'hover:bg-sky-500/20 hover:text-sky-400 hover:border-sky-500/40 text-sky-400',
      badge: socialLinks.telegramHandle,
    },
    {
      name: 'Facebook',
      href: socialLinks.facebook,
      icon: Facebook,
      color: 'hover:bg-blue-700/20 hover:text-blue-500 hover:border-blue-600/40 text-blue-500',
      badge: socialLinks.facebookName,
    },
    {
      name: 'Instagram',
      href: socialLinks.instagram,
      icon: Instagram,
      color: 'hover:bg-pink-600/20 hover:text-pink-400 hover:border-pink-500/40 text-pink-400',
      badge: `@${socialLinks.instagramHandle}`,
    },
    {
      name: 'Email',
      href: `mailto:${socialLinks.email}`,
      icon: Mail,
      color: 'hover:bg-amber-500/20 hover:text-amber-400 hover:border-amber-500/40 text-amber-400',
      badge: socialLinks.email,
    },
  ];

  if (variant === 'pills') {
    return (
      <div className={`flex flex-wrap items-center gap-2 sm:gap-2.5 ${className}`}>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm font-medium text-[#D7E2EA] transition-all duration-200 hover:scale-105 ${item.color}`}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>{item.name}</span>
            </a>
          );
        })}
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 w-full ${className}`}>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10 transition-all duration-200 hover:bg-white/10 hover:border-white/20 group cursor-pointer`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center transition-colors ${item.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-start">
                  <span className="text-xs font-bold text-white group-hover:text-white transition-colors">{item.name}</span>
                  <span className="text-[11px] text-[#D7E2EA]/60 font-mono">{item.badge}</span>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#D7E2EA]/40 group-hover:text-white transition-colors">↗</span>
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 sm:gap-3 ${className}`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`${item.name} - ${item.badge}`}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#D7E2EA]/80 transition-all duration-200 hover:scale-110 ${item.color}`}
          >
            <Icon className="w-4 h-4" />
          </a>
        );
      })}
    </div>
  );
}
