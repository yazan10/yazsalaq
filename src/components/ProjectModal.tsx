import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import LiveProjectButton from './LiveProjectButton';
import { useLanguage } from '../context/LanguageContext';
import { ProjectItemData } from './ProjectsSection';

interface ProjectModalProps {
  project: ProjectItemData | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t, isRTL } = useLanguage();

  if (!project) return null;

  const categoryLabel = project.categoryKey === 'client' ? t.projects.clientLabel : t.projects.personalLabel;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className={`relative w-full max-w-4xl rounded-[30px] sm:rounded-[40px] bg-[#0C0C0C] border-2 border-[#D7E2EA] p-5 sm:p-8 shadow-2xl text-[#D7E2EA] z-10 my-6 max-h-[90vh] overflow-y-auto ${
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
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#D7E2EA]/20">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="font-black text-3xl sm:text-5xl text-[#D7E2EA]">
                {project.number}
              </span>
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-semibold">
                  {categoryLabel} • {t.projectModal.showcaseSuffix}
                </span>
                <h3 className="text-xl sm:text-3xl font-bold text-[#D7E2EA]">
                  {project.name}
                </h3>
              </div>
            </div>

            <div className={`${isRTL ? 'ml-12 sm:ml-0' : 'mr-12 sm:mr-0'}`}>
              <LiveProjectButton label={t.projects.liveProjectButton} href={project.liveUrl} />
            </div>
          </div>

          {/* Image Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6">
            <div className="space-y-4 sm:space-y-6">
              <div className="rounded-[24px] sm:rounded-[30px] overflow-hidden bg-[#16181D] border border-white/10">
                <img
                  src={project.col1Image1}
                  alt={`${project.name} detail 1`}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-[24px] sm:rounded-[30px] overflow-hidden bg-[#16181D] border border-white/10">
                <img
                  src={project.col1Image2}
                  alt={`${project.name} detail 2`}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="rounded-[24px] sm:rounded-[30px] overflow-hidden bg-[#16181D] border border-white/10 flex items-center">
              <img
                src={project.col2Image}
                alt={`${project.name} main view`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
