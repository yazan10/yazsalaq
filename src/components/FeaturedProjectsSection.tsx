import FadeIn from './FadeIn';
import { useLanguage } from '../context/LanguageContext';

const copy = {
  ar: {
    eyebrow: 'أعمالي ومنصاتي',
    heading: 'مشاريعي',
    intro: 'أفكار رقمية أعمل على تحويلها إلى منصات وتجارب عملية.',
    projects: [
      { number: '01', name: 'وسيطي', type: 'سوق رقمي للوساطة', description: 'منصة تجمع العملاء بالوسطاء المستقلين لطلب المنتجات من المتاجر المحلية والعالمية، واستقبال عروض الأسعار ومقارنتها بسهولة.' },
      { number: '02', name: 'طاقة', type: 'منصة رقمية', description: 'مشروع رقمي مستقل أعمل على تطويره وتوسيع خدماته وربطه ضمن منظومة مشاريعي.' },
      { number: '03', name: 'طلبي', type: 'منصة الطلبات والتوصيل', description: 'منصة لتنظيم الطلبات وخدمات التوصيل، مع العمل على تكاملها مع وسيطي لتقديم تجربة مترابطة.' },
    ],
  },
  en: {
    eyebrow: 'SELECTED WORK',
    heading: 'My Projects',
    intro: 'Digital ideas I am shaping into practical platforms and experiences.',
    projects: [
      { number: '01', name: 'Waseeti', type: 'Digital brokerage marketplace', description: 'Connects customers with independent brokers to request products from local and global stores, receive offers, and compare quotes.' },
      { number: '02', name: 'Taqa', type: 'Digital platform', description: 'An independent digital project that I am developing and expanding as part of my platform ecosystem.' },
      { number: '03', name: 'Talabi', type: 'Orders & delivery platform', description: 'A platform focused on organizing orders and delivery services, with planned integration into the Waseeti ecosystem.' },
    ],
  },
  he: {
    eyebrow: 'העבודות והפלטפורמות שלי',
    heading: 'הפרויקטים שלי',
    intro: 'רעיונות דיגיטליים שאני הופך לפלטפורמות ולחוויות מעשיות.',
    projects: [
      { number: '01', name: 'Waseeti', type: 'זירת תיווך דיגיטלית', description: 'מחברת לקוחות עם מתווכים עצמאיים להזמנת מוצרים מחנויות מקומיות ובינלאומיות ולהשוואת הצעות מחיר.' },
      { number: '02', name: 'Taqa', type: 'פלטפורמה דיגיטלית', description: 'פרויקט דיגיטלי עצמאי שנמצא בפיתוח ובהרחבה כחלק ממערכת הפלטפורמות שלי.' },
      { number: '03', name: 'Talabi', type: 'פלטפורמת הזמנות ומשלוחים', description: 'פלטפורמה לארגון הזמנות ושירותי משלוחים, עם תכנון לשילוב במערכת Waseeti.' },
    ],
  },
};

export default function FeaturedProjectsSection() {
  const { language, isRTL } = useLanguage();
  const t = copy[language];

  return (
    <section
      id="my-projects"
      dir={isRTL ? 'rtl' : 'ltr'}
      className="relative z-[1] bg-[#0C0C0C] text-[#D7E2EA] px-4 sm:px-8 md:px-12 py-14 sm:py-18 md:py-24"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={24} duration={0.65}>
          <div className="text-center mb-8 sm:mb-10 md:mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/15 px-4 py-2 text-[11px] sm:text-xs tracking-[0.18em] text-[#D7E2EA]/60 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B45CFF]" />
              {t.eyebrow}
            </span>
            <h2 className="hero-heading font-black tracking-tight text-white" style={{ fontSize: 'clamp(2.4rem, 8vw, 6rem)', lineHeight: 1.08 }}>
              {t.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base md:text-lg text-[#D7E2EA]/60 max-w-2xl mx-auto leading-relaxed">
              {t.intro}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 items-stretch">
          {t.projects.map((project, index) => (
            <FadeIn key={project.number} delay={index * 0.08} y={22} duration={0.6}
              className={index === 2 ? 'col-span-2 md:col-span-1 w-[calc(50%-0.375rem)] md:w-full justify-self-center' : 'w-full'}>
              <article className="group h-full min-h-[205px] sm:min-h-[250px] rounded-[20px] sm:rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1B1424] via-[#131218] to-[#101010] p-4 sm:p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#B45CFF]/50 hover:shadow-[0_18px_55px_rgba(150,55,220,0.12)]">
                <div className="flex items-center justify-between mb-5 sm:mb-8">
                  <span className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#B45CFF]">{project.number}</span>
                  <span className="h-8 w-8 sm:h-10 sm:w-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover:text-white group-hover:border-[#B45CFF]/60 transition-colors">↗</span>
                </div>
                <div className="mt-auto">
                  <p className="text-[10px] sm:text-xs md:text-sm font-semibold text-[#B45CFF] mb-2">{project.type}</p>
                  <h3 className="text-lg sm:text-2xl md:text-3xl font-black text-white mb-2 sm:mb-3">{project.name}</h3>
                  <p className="text-xs sm:text-sm md:text-[15px] leading-6 sm:leading-7 text-[#D7E2EA]/65">{project.description}</p>
                </div>
                <div className="mt-4 sm:mt-6 h-px w-full bg-gradient-to-r from-[#B45CFF]/60 to-transparent" />
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
