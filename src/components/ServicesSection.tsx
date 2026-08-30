import FadeIn from './FadeIn';
import { useLanguage } from '../context/LanguageContext';

export default function ServicesSection() {
  const { t, isRTL } = useLanguage();

  return (
    <section
      id="services"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[36px] sm:rounded-t-[50px] md:rounded-t-[60px] px-4 sm:px-8 md:px-12 py-16 sm:py-24 md:py-32 relative z-0"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={40} duration={0.8}>
          <h2
            style={{ fontSize: 'clamp(2.5rem, 10vw, 150px)', lineHeight: 1.1 }}
            className={`text-[#0C0C0C] font-black text-center tracking-tight mb-12 sm:mb-20 md:mb-28 select-none ${
              isRTL ? '' : 'uppercase'
            }`}
          >
            {t.services.heading}
          </h2>
        </FadeIn>

        {/* Vertical List of 5 Service Items */}
        <div className="border-t border-[#0C0C0C]/15">
          {t.services.items.map((service, index) => (
            <FadeIn
              key={service.id}
              delay={index * 0.08}
              y={25}
              duration={0.7}
              className="border-b border-[#0C0C0C]/15 py-6 sm:py-10 md:py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-8 md:gap-12 group transition-colors duration-300"
            >
              {/* Number */}
              <div
                style={{ fontSize: 'clamp(2.5rem, 8vw, 130px)' }}
                className="font-black text-[#0C0C0C] leading-none shrink-0 select-none tracking-tight sm:w-[140px] md:w-[200px]"
              >
                {service.number}
              </div>

              {/* Title + Description */}
              <div className="flex-1 flex flex-col justify-center gap-1.5 sm:gap-3 text-start">
                <h3
                  style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2rem)' }}
                  className="font-bold text-[#0C0C0C] leading-tight select-none"
                >
                  {service.title}
                </h3>
                <p
                  style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)' }}
                  className="font-normal leading-relaxed max-w-2xl text-[#0C0C0C]/70 select-none"
                >
                  {service.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
