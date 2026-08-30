import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';
import { useLanguage } from '../context/LanguageContext';

export interface ProjectItemData {
  id: string;
  number: string;
  categoryKey: 'client' | 'personal';
  name: string;
  description: string;
  liveUrl: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
}

const fallbackProjectImage = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80';

interface CardProps {
  key?: React.Key;
  project: ProjectItemData;
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  totalCards: number;
  onOpenProject?: (project: ProjectItemData) => void;
  clientLabel: string;
  personalLabel: string;
  liveProjectButton: string;
  isRTL: boolean;
}

function ProjectCard({
  project,
  index,
  progress,
  range,
  targetScale,
  onOpenProject,
  clientLabel,
  personalLabel,
  liveProjectButton,
}: CardProps) {
  const cardContainerRef = useRef<HTMLDivElement | null>(null);

  const scale = useTransform(progress, range, [1, targetScale]);
  const topOffset = 60 + index * 20;

  const categoryText = project.categoryKey === 'client' ? clientLabel : personalLabel;

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src !== fallbackProjectImage) {
      target.src = fallbackProjectImage;
    }
  };

  return (
    <div
      ref={cardContainerRef}
      className="min-h-[70vh] sm:min-h-[80vh] md:min-h-[85vh] flex items-center justify-center sticky mb-6 sm:mb-10"
      style={{ top: `${topOffset}px` }}
    >
      <motion.div
        style={{
          scale,
          top: `calc(-2vh + ${index * 16}px)`,
        }}
        className="w-full max-w-6xl rounded-[28px] sm:rounded-[44px] md:rounded-[56px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between shadow-2xl relative origin-top"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 sm:pb-4 md:pb-6 border-b border-[#D7E2EA]/20">
          <div className="flex items-center gap-3 sm:gap-6 md:gap-8 flex-wrap">
            {/* Project Number */}
            <span
              style={{ fontSize: 'clamp(1.8rem, 4.5vw, 4rem)' }}
              className="font-black text-[#D7E2EA] leading-none select-none tracking-tight"
            >
              {project.number}
            </span>

            {/* Category and Title */}
            <div className="flex flex-col text-start max-w-lg">
              <span className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-wider text-[#D7E2EA]/60 uppercase">
                {categoryText}
              </span>
              <h3
                style={{ fontSize: 'clamp(1.05rem, 2vw, 1.9rem)' }}
                className="font-bold text-[#D7E2EA] tracking-wide"
              >
                {project.name}
              </h3>
              {project.description && (
                <p className="text-xs sm:text-sm text-[#D7E2EA]/70 mt-1 line-clamp-2 sm:line-clamp-none">
                  {project.description}
                </p>
              )}
            </div>
          </div>

          {/* Live Project Button */}
          <div>
            <LiveProjectButton
              label={liveProjectButton}
              onClick={() => onOpenProject && onOpenProject(project)}
              href={project.liveUrl}
            />
          </div>
        </div>

        {/* Bottom Row: 2-Column Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-5 md:gap-6 pt-3 sm:pt-5 md:pt-6">
          {/* Left Column (40% width): 2 stacked images */}
          <div className="md:col-span-4 flex flex-col gap-3 sm:gap-5 md:gap-6">
            <div
              style={{ height: 'clamp(110px, 14vw, 210px)' }}
              className="w-full rounded-[20px] sm:rounded-[36px] md:rounded-[46px] overflow-hidden bg-[#16181D] border border-white/10"
            >
              <img
                src={project.col1Image1}
                alt={`${project.name} 1`}
                loading="lazy"
                onError={handleImageError}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            <div
              style={{ height: 'clamp(130px, 18vw, 300px)' }}
              className="w-full rounded-[20px] sm:rounded-[36px] md:rounded-[46px] overflow-hidden bg-[#16181D] border border-white/10"
            >
              <img
                src={project.col1Image2}
                alt={`${project.name} 2`}
                loading="lazy"
                onError={handleImageError}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column (60% width): 1 tall image */}
          <div className="md:col-span-6 h-[200px] sm:h-[300px] md:h-auto min-h-[190px] rounded-[20px] sm:rounded-[36px] md:rounded-[46px] overflow-hidden bg-[#16181D] border border-white/10">
            <img
              src={project.col2Image}
              alt={`${project.name} showcase`}
              loading="lazy"
              onError={handleImageError}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface ProjectsSectionProps {
  onOpenProject?: (project: ProjectItemData) => void;
}

export default function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const { t, isRTL } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const projects = t.projects.items;
  const totalCards = projects.length;

  return (
    <section
      id="projects"
      ref={containerRef}
      className="bg-[#0C0C0C] rounded-t-[32px] sm:rounded-t-[48px] md:rounded-t-[60px] -mt-8 sm:-mt-12 md:-mt-14 relative z-10 px-3 sm:px-6 md:px-10 pt-16 sm:pt-20 md:pt-28 pb-20 sm:pb-24"
    >
      {/* Section Heading */}
      <FadeIn delay={0} y={40} duration={0.8}>
        <h2
          style={{ fontSize: 'clamp(2.3rem, 9vw, 140px)', lineHeight: 1.1 }}
          className={`hero-heading font-black text-center tracking-tight mb-8 sm:mb-14 md:mb-20 select-none ${
            isRTL ? '' : 'uppercase'
          }`}
        >
          {t.projects.heading}
        </h2>
      </FadeIn>

      {/* Sticky Stacking Cards Container */}
      <div className="relative">
        {projects.map((project, index) => {
          const targetScale = 1 - (totalCards - 1 - index) * 0.03;
          const start = index / totalCards;
          const end = (index + 1) / totalCards;

          return (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              progress={scrollYProgress}
              range={[start, end]}
              targetScale={targetScale}
              totalCards={totalCards}
              onOpenProject={onOpenProject}
              clientLabel={t.projects.clientLabel}
              personalLabel={t.projects.personalLabel}
              liveProjectButton={t.projects.liveProjectButton}
              isRTL={isRTL}
            />
          );
        })}
      </div>
    </section>
  );
}
