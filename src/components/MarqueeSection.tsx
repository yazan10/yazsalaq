import React, { useRef, useState, useEffect } from 'react';

// Curated, ultra-reliable Unsplash image URLs with fallback handling
const showcaseImages = [
  // 1. Phone systems & hardware/software repair
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
  // 2. Coding & Software Development
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
  // 3. Mobile micro-soldering & diagnostics
  'https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=800&q=80',
  // 4. Restaurant management & digital POS ordering
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
  // 5. Social media marketing & brand growth
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
  // 6. Mobile systems firmware & cyber security
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
  // 7. Electronic dining & kitchen automation
  'https://images.unsplash.com/photo-1556742049-0a67e5572263?auto=format&fit=crop&w=800&q=80',
  // 8. Mobile software tools & programming
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
  // 9. Digital invitations & events
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
  // 10. Education, online training & certifications
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
  // 11. Marketing dashboards & statistics
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  // 12. Smart device hardware chips
  'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=800&q=80',
];

const fallbackImage = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80';

// Row 1: first 6 images tripled
const row1Images = [...showcaseImages.slice(0, 6), ...showcaseImages.slice(0, 6), ...showcaseImages.slice(0, 6)];
// Row 2: next 6 images tripled
const row2Images = [...showcaseImages.slice(6), ...showcaseImages.slice(6), ...showcaseImages.slice(6)];

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState<number>(0);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const calculatedOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.22;
      setOffset(calculatedOffset);
    };

    const onScroll = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const row1Transform = `translateX(${offset - 150}px)`;
  const row2Transform = `translateX(${-(offset - 150)}px)`;

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src !== fallbackImage) {
      target.src = fallbackImage;
    }
  };

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-12 sm:pt-20 md:pt-28 pb-8 sm:pb-12 overflow-hidden w-full select-none"
    >
      <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
        {/* Row 1: Moves RIGHT on scroll */}
        <div
          className="flex gap-3 sm:gap-4 md:gap-5 w-max"
          style={{
            transform: row1Transform,
            willChange: 'transform',
          }}
        >
          {row1Images.map((src, idx) => (
            <div
              key={`row1-${idx}`}
              className="w-[240px] sm:w-[320px] md:w-[400px] h-[150px] sm:h-[200px] md:h-[260px] min-w-[240px] sm:min-w-[320px] md:min-w-[400px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#16181D] shadow-lg border border-white/10 relative group shrink-0"
            >
              <img
                src={src}
                alt={`Showcase ${idx + 1}`}
                loading="lazy"
                decoding="async"
                onError={handleImageError}
                className="w-full h-full object-cover select-none pointer-events-none rounded-2xl sm:rounded-3xl brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Row 2: Moves LEFT on scroll */}
        <div
          className="flex gap-3 sm:gap-4 md:gap-5 w-max"
          style={{
            transform: row2Transform,
            willChange: 'transform',
          }}
        >
          {row2Images.map((src, idx) => (
            <div
              key={`row2-${idx}`}
              className="w-[240px] sm:w-[320px] md:w-[400px] h-[150px] sm:h-[200px] md:h-[260px] min-w-[240px] sm:min-w-[320px] md:min-w-[400px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#16181D] shadow-lg border border-white/10 relative group shrink-0"
            >
              <img
                src={src}
                alt={`Showcase ${idx + 1}`}
                loading="lazy"
                decoding="async"
                onError={handleImageError}
                className="w-full h-full object-cover select-none pointer-events-none rounded-2xl sm:rounded-3xl brightness-90 contrast-105 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
