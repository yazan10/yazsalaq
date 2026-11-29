export type Language = 'ar' | 'en' | 'he';

export interface SocialLinks {
  linkedin: string;
  twitter: string;
  telegram: string;
  telegramHandle: string;
  facebook: string;
  facebookName: string;
  instagram: string;
  instagramHandle: string;
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
}

export const socialLinks: SocialLinks = {
  linkedin: 'https://www.linkedin.com/in/yaz-salaq-380743432?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
  twitter: 'https://x.com/yazsalaq?s=11',
  telegram: 'https://t.me/YAZsalaq',
  telegramHandle: '@YAZsalaq',
  facebook: 'https://facebook.com/YazSalaq',
  facebookName: 'Yaz Salaq',
  instagram: 'https://instagram.com/yaz.salaqq',
  instagramHandle: 'yaz.salaqq',
  whatsapp: 'https://wa.me/970598951793',
  whatsappDisplay: '+970 598 951 793',
  email: 'yazsalaq1@gmail.com',
};

export interface TranslationData {
  nav: {
    about: string;
    services: string;
    projects: string;
    contact: string;
    instagram: string;
  };
  hero: {
    greeting: string;
    badge: string;
    subtitle: string;
    contactButton: string;
    characterAlt: string;
    whatsappButton: string;
  };
  marquee: {
    skills: string[];
  };
  about: {
    heading: string;
    bio: string;
    tagline: string;
    pills: {
      tl: string;
      tr: string;
      bl: string;
      br: string;
    };
    contactButton: string;
  };
  services: {
    heading: string;
    items: {
      id: string;
      number: string;
      title: string;
      description: string;
    }[];
  };
  projects: {
    heading: string;
    clientLabel: string;
    personalLabel: string;
    liveProjectButton: string;
    items: {
      id: string;
      number: string;
      categoryKey: 'client' | 'personal';
      name: string;
      description: string;
      liveUrl: string;
      col1Image1: string;
      col1Image2: string;
      col2Image: string;
    }[];
  };
  contactModal: {
    tag: string;
    title: string;
    description: string;
    email: string;
    phone: string;
    socialsHeading: string;
    copy: string;
    copied: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    whatsappDirect: string;
    successTitle: string;
    successDesc: string;
  };
  faceSection: {
    mission: string;
    p1: string;
    p2: string;
    videoFallback: string;
  };
  projectModal: {
    showcaseSuffix: string;
  };
}

export const translations: Record<Language, TranslationData> = {
  ar: {
    nav: {
      about: 'عني',
      services: 'الخدمات',
      projects: 'المشاريع',
      contact: 'تواصل',
      instagram: 'انستغرام',
    },
    hero: {
      greeting: 'مرحبا انا يزن',
      badge: 'فلسطيني الهوى -- 21 عاماً من العطاء',
      subtitle: 'مطور برمجيات وأدوات صيانة أنظمة الهواتف، ومؤسس منصات رقمية وحلول تسويقية وإدارية متكاملة',
      contactButton: 'تواصل معي',
      characterAlt: 'يزن السلاق - مطور ومبتكر تقني',
      whatsappButton: 'واتساب مباشر',
    },
    marquee: {
      skills: [
        'صيانة أنظمة الهواتف',
        'تطوير برمجيات الموبايل',
        'منصة تعليمنا',
        'إدارة أنظمة المطاعم (منيو زد)',
        'التسويق الرقمي (ايكو)',
        'منصة بصمة للدعوات',
        '21 عاماً من العطاء',
        'أنظمة التعرف على الوجوه',
      ],
    },
    about: {
      heading: 'نبذة عني',
      tagline: 'يزن السلاق | فلسطيني الهوى -- 21 عاماً من العطاء',
      bio: 'يزن السلاق فلسطيني الهوى، 21 عاماً من العطاء والإبداع التقني. أعمل بأعمال حرة في سبيل مشاريع شخصية ريادية، حيث أبني مشاريع وأطور أدوات برمجية متخصصة في صيانة أنظمة الهواتف المحمولة لجميع الأنظمة، وأقود سلسلة مشاريع لشركات التسويق الإلكتروني وإدارة المطاعم، ومالك منصة تعليمنا لتقديم الدورات والشهادات الاحترافية.',
      pills: {
        tl: 'صيانة أنظمة الهواتف',
        tr: 'إدارة المطاعم (منيو زد)',
        bl: 'التسويق الرقمي (ايكو)',
        br: 'مالك منصة تعليمنا',
      },
      contactButton: 'تواصل معي',
    },
    services: {
      heading: 'الخدمات',
      items: [
        {
          id: '01',
          number: '01',
          title: 'برمجة وصيانة أنظمة الهواتف المحمولة',
          description:
            'تطوير أدوات برمجية متقدمة وحلول تقنية شاملة لصيانة وتعديل وفلاش وتخطي أنظمة تشغيل الهواتف الذكية لكافة الأنظمة والشركات.',
        },
        {
          id: '02',
          number: '02',
          title: 'منصة تعليمنا لدورات السوفت وير والشهادات',
          description:
            'تقديم دورات تدريبية متخصصة واحترافية عبر الإنترنت في صيانة برمجيات الهواتف المحمولة (Software) ومنح شهادات معتمدة.',
        },
        {
          id: '03',
          number: '03',
          title: 'أنظمة إدارة وتشغيل المطاعم (منيو زد)',
          description:
            'بناء وتطوير منصات رقمية سحابية متكاملة لإدارة قوائم الطعام الإلكترونية، والطلبات، وعمليات الدفع وإدارة الفروع.',
        },
        {
          id: '04',
          number: '04',
          title: 'حلول التسويق الإلكتروني والسوشيال ميديا (منصة ايكو)',
          description:
            'تطوير وإدارة استراتيجيات التسويق الرقمي المتقدمة، وأتمتة الحملات الإعلانية، وبناء حضور قوي ومؤثر للمشاريع والعلامات التجارية.',
        },
        {
          id: '05',
          number: '05',
          title: 'تطوير المنصات الرقمية والدعوات التفاعلية (منصة بصمة)',
          description:
            'برمجة حلول مبتكرة للبطاقات والدعوات الرقمية الذكية وإدارة حضور الفعاليات والمناسبات الكبرى.',
        },
      ],
    },
    projects: {
      heading: 'المشاريع',
      clientLabel: 'منصة معتمدة',
      personalLabel: 'مشروع ريادي',
      liveProjectButton: 'معاينة المنصة',
      items: [
        {
          id: '01',
          number: '01',
          categoryKey: 'client',
          name: 'منصة منيو زد لإدارة المطاعم إلكترونياً',
          description: 'نظام سحابي متكامل لإدارة المطاعم والقوائم الرقمية والطلبات وعمليات الدفع الذكية بكل سهولة وسرعة.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1556742049-0a67e5572263?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '02',
          number: '02',
          categoryKey: 'personal',
          name: 'منصة ايكو لخدمات السوشيال ميديا والتسويق',
          description: 'منصة رقمية متطورة لتوفير حلول وإدارة حملات التسويق الإلكتروني والسوشيال ميديا والأتمتة الرقمية.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '03',
          number: '03',
          categoryKey: 'client',
          name: 'منصة بصمة للدعوات الرقمية الذكية',
          description: 'منصة ذكية متخصصة في تصميم وإرسال الدعوات الرقمية التفاعلية وإدارة تأكيد حضور المناسبات والفعاليات.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '04',
          number: '04',
          categoryKey: 'client',
          name: 'منصة تعليمنا لدورات صيانة الهواتف والشهادات',
          description: 'منصة تعليمية رائدة تقدم دورات تخصصية في صيانة سوفت وير الهواتف المحمولة ومنح شهادات معتمدة.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
        },
                {
          id: '05',
          number: '05',
          categoryKey: 'personal',
          name: 'وسيطي | Waseeti',
          description: 'منصة تربط العملاء بالوسطاء المستقلين لطلب المنتجات من المتاجر المحلية والعالمية واستقبال عروض الأسعار ومقارنتها.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1: 'https://images.unsplash.com/photo-1556742049-0a67e5572263?auto=format&fit=crop&w=1000&q=80',
          col1Image2: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1000&q=80',
          col2Image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '06',
          number: '06',
          categoryKey: 'personal',
          name: 'طاقة | Taqa',
          description: 'مشروع رقمي مستقل أعمل على تطويره وتوسيع خدماته ضمن مجموعة مشاريعي.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
          col1Image2: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80',
          col2Image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '07',
          number: '07',
          categoryKey: 'personal',
          name: 'طلبي | Talabi',
          description: 'منصة لتنظيم الطلبات وخدمات التوصيل، مع توجه لربطها بمنظومة وسيطي.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
          col1Image2: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1000&q=80',
          col2Image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1200&q=80',
        },
      ],
    },
    contactModal: {
      tag: 'تواصل مباشر مع يزن',
      title: 'لنبني ونطور معاً مشاريعك الرقمية',
      description: 'هل تبحث عن أدوات برمجية لصيانة الهواتف، أو منصات لإدارة المطاعم، أو حملات تسويقية؟ تواصل معي مباشرة.',
      email: socialLinks.email,
      phone: socialLinks.whatsappDisplay,
      socialsHeading: 'حساباتي وشبكات التواصل',
      copy: 'نسخ',
      copied: 'تم النسخ!',
      nameLabel: 'الاسم الكريم',
      namePlaceholder: 'يزن أو اسمك الكريم',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'name@example.com',
      messageLabel: 'تفاصيل طلبك أو استفسارك',
      messagePlaceholder: 'أخبرني عن مشروعك، النظام المطلوب، أو الدورة التدريبية التي تود الاستفسار عنها...',
      sendButton: 'إرسال الرسالة',
      whatsappDirect: 'محادثة مباشرة عبر واتساب',
      successTitle: 'تم استلام رسالتك بنجاح!',
      successDesc: 'شكراً لتواصلك، سيقوم يزن بالرد عليك في أقرب وقت.',
    },
    faceSection: {
      mission: 'We built this platform with a single purpose to eliminate operational chaos and restore balance to your daily business routine',
      p1: 'I Was Exhausted By Software That Demanded More Effort Than It Actually Saved. That Is Why We Engineered An Autonomous Architecture That Operates Silently In The Background.',
      p2: 'Your Business Should Serve Your Life, Not Consume It. Let Our Algorithms Handle The Heavy Lifting, So You Can Focus On The Vision.',
      videoFallback: 'Autonomous Neural Scanning Engine Active',
    },
    projectModal: {
      showcaseSuffix: 'تفاصيل المنصة',
    },
  },
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      contact: 'Contact',
      instagram: 'Instagram',
    },
    hero: {
      greeting: "Hi, i'm Yazan",
      badge: 'Palestinian Spirit -- 21 Years of Devotion',
      subtitle: 'Software tools developer for mobile systems, founder of Taaleemona platform, and digital solutions architect for marketing & restaurants',
      contactButton: 'Contact Me',
      characterAlt: 'Yazan Salaq - Tech Creator & Developer',
      whatsappButton: 'Direct WhatsApp',
    },
    marquee: {
      skills: [
        'Phone Systems Repair',
        'Mobile Software Tools',
        'Taaleemona Academy',
        'Restaurant Systems (Menu Z)',
        'Digital Marketing (Eco)',
        'Basma Invitations',
        '21 Years of Excellence',
        'Facial Recognition Vision',
      ],
    },
    about: {
      heading: 'About me',
      tagline: 'Yazan Salaq | Palestinian Spirit -- 21 Years of Devotion',
      bio: 'Yazan Salaq, a Palestinian passionate technologist with 21 years of dedication and innovation. I work on freelance and personal ventures, developing specialized software tools for mobile phone systems repair across all platforms. I lead digital ecosystems for marketing and restaurant management firms, and I own the Taaleemona platform offering certified mobile software maintenance courses.',
      pills: {
        tl: 'Phone OS Repair Tools',
        tr: 'Restaurant Mgmt (Menu Z)',
        bl: 'Digital Marketing (Eco)',
        br: 'Owner of Taaleemona',
      },
      contactButton: 'Contact Me',
    },
    services: {
      heading: 'Services',
      items: [
        {
          id: '01',
          number: '01',
          title: 'Mobile Phone Systems & Software Development',
          description:
            'Engineering advanced software utilities and custom solutions for flashing, unlocking, diagnosing, and repairing all mobile operating systems.',
        },
        {
          id: '02',
          number: '02',
          title: 'Taaleemona Academy & Certified Courses',
          description:
            'Delivering specialized, practical online training courses in mobile software maintenance and awarding recognized completion certificates.',
        },
        {
          id: '03',
          number: '03',
          title: 'Restaurant Tech & Management (Menu Z)',
          description:
            'Building end-to-end cloud platforms for interactive digital menus, order tracking, and restaurant operations.',
        },
        {
          id: '04',
          number: '04',
          title: 'Digital Marketing & Social Media (Eco Platform)',
          description:
            'Designing digital marketing architectures, social media growth suites, and automated outreach strategies.',
        },
        {
          id: '05',
          number: '05',
          title: 'Smart Digital Invitations (Basma Platform)',
          description:
            'Developing innovative digital invitation systems with real-time RSVP management and interactive guest experiences.',
        },
      ],
    },
    projects: {
      heading: 'Projects',
      clientLabel: 'Featured Platform',
      personalLabel: 'Flagship Project',
      liveProjectButton: 'Explore Platform',
      items: [
        {
          id: '01',
          number: '01',
          categoryKey: 'client',
          name: 'Menu Z Platform -- Electronic Restaurant Management',
          description: 'All-in-one cloud ecosystem managing digital menus, POS orders, and dining automation.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1556742049-0a67e5572263?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '02',
          number: '02',
          categoryKey: 'personal',
          name: 'Eco Platform -- Social Media & Marketing Services',
          description: 'Specialized digital marketing platform streamlining campaigns, social automation, and brand growth.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '03',
          number: '03',
          categoryKey: 'client',
          name: 'Basma Platform -- Smart Digital Invitations',
          description: 'Modern digital invitation suite featuring interactive RSVP management and event coordination.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '04',
          number: '04',
          categoryKey: 'client',
          name: 'Taaleemona Platform -- Phone Software Courses & Certificates',
          description: 'Leading education portal providing certified phone software repair training and verifiable credentials.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
        },
                {
          id: '05',
          number: '05',
          categoryKey: 'personal',
          name: 'Waseeti',
          description: 'A marketplace connecting customers with independent brokers to request products from local and global stores, receive offers, and compare quotes.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1: 'https://images.unsplash.com/photo-1556742049-0a67e5572263?auto=format&fit=crop&w=1000&q=80',
          col1Image2: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1000&q=80',
          col2Image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '06',
          number: '06',
          categoryKey: 'personal',
          name: 'Taqa',
          description: 'An independent digital project I am developing and expanding as part of my portfolio.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
          col1Image2: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80',
          col2Image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '07',
          number: '07',
          categoryKey: 'personal',
          name: 'Talabi',
          description: 'A platform for organizing orders and delivery services, with planned integration into the Waseeti ecosystem.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
          col1Image2: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1000&q=80',
          col2Image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1200&q=80',
        },
      ],
    },
    contactModal: {
      tag: 'Direct Contact with Yazan',
      title: "Let's Build & Scale Together",
      description: 'Need phone systems repair tools, restaurant platforms, marketing systems, or course inquiries? Reach out directly.',
      email: socialLinks.email,
      phone: socialLinks.whatsappDisplay,
      socialsHeading: 'Official Social & Direct Channels',
      copy: 'Copy',
      copied: 'Copied!',
      nameLabel: 'Your Name',
      namePlaceholder: 'Yazan / Client Name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@example.com',
      messageLabel: 'Project Details & Inquiries',
      messagePlaceholder: 'Tell Yazan about your project, system requirements, or inquiries...',
      sendButton: 'Send Message',
      whatsappDirect: 'Chat on WhatsApp',
      successTitle: 'Message Received!',
      successDesc: 'Thanks for reaching out, Yazan will get back to you shortly.',
    },
    faceSection: {
      mission: 'We built this platform with a single purpose to eliminate operational chaos and restore balance to your daily business routine',
      p1: 'I Was Exhausted By Software That Demanded More Effort Than It Actually Saved. That Is Why We Engineered An Autonomous Architecture That Operates Silently In The Background.',
      p2: 'Your Business Should Serve Your Life, Not Consume It. Let Our Algorithms Handle The Heavy Lifting, So You Can Focus On The Vision.',
      videoFallback: 'Autonomous Neural Scanning Engine Active',
    },
    projectModal: {
      showcaseSuffix: 'Platform Overview',
    },
  },
  he: {
    nav: {
      about: 'אודות',
      services: 'שירותים',
      projects: 'פרויקטים',
      contact: 'צור קשר',
      instagram: 'אינסטגרם',
    },
    hero: {
      greeting: 'שלום, אני יזאן',
      badge: 'יזאן אל-סלאק -- 21 שנות עשייה ויצירה',
      subtitle: 'מפתח כלים ותוכנות לתיקון מערכות סמארטפונים, בעל פלטפורמת תעלימונה ומפתח מערכות שיווק ומסעדות',
      contactButton: 'צור קשר',
      characterAlt: 'יזאן - מפתח ויזם טכנולוגי',
      whatsappButton: 'וואטסאפ ישיר',
    },
    marquee: {
      skills: [
        'תיקון מערכות סמארטפונים',
        'פיתוח כלי תוכנה',
        'פלטפורמת תעלימונה',
        'מערכות ניהול מסעדות (Menu Z)',
        'שיווק דיגיטלי (Eco)',
        'הזמנות דיגיטליות (Basma)',
        '21 שנות עשייה',
        'מערכות זיהוי פנים',
      ],
    },
    about: {
      heading: 'קצת עליי',
      tagline: 'יזאן אל-סלאק -- 21 שנות עשייה ויצירה טכנולוגית',
      bio: 'יזאן אל-סלאק, 21 שנות עשייה ויזמות טכנולוגית. עובד כפרילנסר על פרויקטים ומיזמים אישיים, מפתח כלי תוכנה מתקדמים לתחזוקת ותיקון מערכות הפעלה לסמארטפונים, מוביל פלטפורמות שיווק דיגיטלי וניהול מסעדות, ובעל פלטפורמת תעלימונה להכשרות ותעודות מקצועיות.',
      pills: {
        tl: 'כלי תוכנה לסמארטפונים',
        tr: 'ניהול מסעדות (Menu Z)',
        bl: 'שיווק דיגיטלי (Eco)',
        br: 'בעלים של תעלימונה',
      },
      contactButton: 'צור קשר',
    },
    services: {
      heading: 'שירותים',
      items: [
        {
          id: '01',
          number: '01',
          title: 'פיתוח ותחזוקת מערכות תוכנה לסמארטפונים',
          description:
            'פיתוח כלי תוכנה מתקדמים ופתרונות מקיפים לתחזוקה, עדכון ותיקון מערכות הפעלה של כלל המכשירים הניידים.',
        },
        {
          id: '02',
          number: '02',
          title: 'פלטפורמת תעלימונה לקורסים והסמכות',
          description:
            'העברת קורסים מעשיים ומקצועיים בתיקון תוכנות סמארטפונים (Software) והענקת תעודות מוסמכות.',
        },
        {
          id: '03',
          number: '03',
          title: 'מערכות ניהול מסעדות (Menu Z)',
          description:
            'בניית פלטפורמות ענן מתקדמות לניהול תפריטים דיגיטליים, הזמנות ותפעול מסעדות באופן יעיל.',
        },
        {
          id: '04',
          number: '04',
          title: 'פתרונות שיווק דיגיטלי וסושיאל (Eco)',
          description:
            'בניית מערכות וניהול אסטרטגיות שיווק דיגיטלי, אוטומציה ונוכחות עוצמתית לעסקים ברשתות החברתיות.',
        },
        {
          id: '05',
          number: '05',
          title: 'הזמנות דיגיטליות חכמות (Basma)',
          description:
            'פיתוח פלטפורמות אינטראקטיביות להזמנות דיגיטליות וניהול אישורי הגעה לאירועים וכנסים.',
        },
      ],
    },
    projects: {
      heading: 'פרויקטים',
      clientLabel: 'פלטפורמה מומלצת',
      personalLabel: 'פרויקט דגל',
      liveProjectButton: 'צפה בפלטפורמה',
      items: [
        {
          id: '01',
          number: '01',
          categoryKey: 'client',
          name: 'פלטפורמת Menu Z לניהול מסעדות דיגיטלי',
          description: 'מערכת ענן מקיפה לניהול תפריטים דיגיטליים, הזמנות ואוטומציה למסעדות.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1556742049-0a67e5572263?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '02',
          number: '02',
          categoryKey: 'personal',
          name: 'פלטפורמת Eco לשירותי סושיאל ומדיה',
          description: 'פלטפורמה לשירותי שיווק דיגיטלי, ניהול קמפיינים ואוטומציה ברשתות החברתיות.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '03',
          number: '03',
          categoryKey: 'client',
          name: 'פלטפורמת Basma להזמנות דיגיטליות',
          description: 'מערכת חכמה לעיצוב ושליחת הזמנות דיגיטליות וניהול אישורי הגעה לאירועים.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '04',
          number: '04',
          categoryKey: 'client',
          name: 'פלטפורמת תעלימונה לקורסים ותעودות',
          description: 'פלטפורמת הדרכה מובילה לקורסי תוכנה ותחזוקת סמארטפונים והנפקת תעודות מוסמכות.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1:
            'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
          col1Image2:
            'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
          col2Image:
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
        },
                {
          id: '05',
          number: '05',
          categoryKey: 'personal',
          name: 'Waseeti',
          description: 'Ein Marktplatz, der Kunden mit unabhängigen Vermittlern verbindet, um Produkte anzufragen und Angebote zu vergleichen.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1: 'https://images.unsplash.com/photo-1556742049-0a67e5572263?auto=format&fit=crop&w=1000&q=80',
          col1Image2: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1000&q=80',
          col2Image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '06',
          number: '06',
          categoryKey: 'personal',
          name: 'Taqa',
          description: 'Ein eigenständiges digitales Projekt, das ich als Teil meines Projektportfolios entwickle.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
          col1Image2: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80',
          col2Image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
        },
        {
          id: '07',
          number: '07',
          categoryKey: 'personal',
          name: 'Talabi',
          description: 'Eine Plattform zur Organisation von Bestellungen und Lieferdiensten mit geplanter Integration in Waseeti.',
          liveUrl: 'https://instagram.com/yaz.salaqq',
          col1Image1: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
          col1Image2: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1000&q=80',
          col2Image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1200&q=80',
        },
      ],
    },
    contactModal: {
      tag: 'יצירת קשר ישיר עם יזאן',
      title: 'בואו נבנה ונפתח יחד את הפרויקט שלכם',
      description: 'מחפשים פתרונות תוכנה לסמארטפונים, מערכות למסעדות, שיווק דיגיטלי או קורסים? פנו ישירות.',
      email: socialLinks.email,
      phone: socialLinks.whatsappDisplay,
      socialsHeading: 'ערוצי תקשורת ורשתות חברתיות',
      copy: 'העתק',
      copied: 'הועתק!',
      nameLabel: 'שם מלא',
      namePlaceholder: 'יזאן / שם הלקוח',
      emailLabel: 'כתובת איمייל',
      emailPlaceholder: 'name@example.com',
      messageLabel: 'פרטי הפרויקט או השאילתה',
      messagePlaceholder: 'ספרו ליזאן על הפרויקט, הדרישות או הקורס שמעניין אתכם...',
      sendButton: 'שליחת הודעה',
      whatsappDirect: 'שיחה ישירה בוואטסאפ',
      successTitle: 'ההודעה נשלחה בהצלחה!',
      successDesc: 'תודה על פנייתך, יזאן יחזור אליך בהקדם.',
    },
    faceSection: {
      mission: 'We built this platform with a single purpose to eliminate operational chaos and restore balance to your daily business routine',
      p1: 'I Was Exhausted By Software That Demanded More Effort Than It Actually Saved. That Is Why We Engineered An Autonomous Architecture That Operates Silently In The Background.',
      p2: 'Your Business Should Serve Your Life, Not Consume It. Let Our Algorithms Handle The Heavy Lifting, So You Can Focus On The Vision.',
      videoFallback: 'Autonomous Neural Scanning Engine Active',
    },
    projectModal: {
      showcaseSuffix: 'סקירת פלטפורמה',
    },
  },
};
