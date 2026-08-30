import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, RefreshCw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const VIDEO_SOURCES = [
  'https://assets.mixkit.co/videos/preview/mixkit-cyber-face-recognition-scanning-grid-41228-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-circuit-board-loop-animation-43959-large.mp4',
  'https://res.cloudinary.com/daklr2whx/video/upload/v1778602552/track-video_2_s9lp53.mp4',
];

export default function FaceRecognitionSection() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  // Play video safely handling browser AbortError and autoplay policies
  const safePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setVideoFailed(false);
        })
        .catch((error: unknown) => {
          const err = error as Error;
          // AbortError is a natural lifecycle event when aborting or deferring playback
          if (err.name !== 'AbortError') {
            // Autoplay was prevented by browser policy
            setIsPlaying(false);
          }
        });
    }
  }, [isMuted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.loop = true;

    const handleCanPlay = () => {
      safePlay();
    };

    const handleError = () => {
      const err = video.error;
      // Code 1 is MEDIA_ERR_ABORTED (user or browser cancelled fetch), which is NOT a fatal failure
      if (err && err.code === 1) {
        return;
      }
      // If genuine network/decode failure, try next source
      if (sourceIndex < VIDEO_SOURCES.length - 1) {
        setSourceIndex((prev) => prev + 1);
      } else {
        setVideoFailed(true);
      }
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleError);

    safePlay();

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleError);
      try {
        video.pause();
      } catch {
        // ignore on unmount
      }
    };
  }, [sourceIndex, safePlay]);

  // Cybernetic scanner canvas animation for background / fallback
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let scanY = 0;
    let direction = 1;

    const render = () => {
      const width = (canvas.width = canvas.parentElement?.clientWidth || 800);
      const height = (canvas.height = canvas.parentElement?.clientHeight || 450);

      ctx.clearRect(0, 0, width, height);

      // Grid mesh
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      const gridSize = 32;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Scanner laser line
      scanY += direction * 2;
      if (scanY > height - 10 || scanY < 10) {
        direction *= -1;
      }

      const grad = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 30, width, 60);

      // Laser core
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(width, scanY);
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [videoFailed]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      const p = video.play();
      if (p !== undefined) {
        p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleRetry = () => {
    setVideoFailed(false);
    setSourceIndex(0);
    const video = videoRef.current;
    if (video) {
      video.load();
      safePlay();
    }
  };

  return (
    <section className="relative min-h-screen w-full bg-[#FF0000] flex flex-col z-10 overflow-hidden text-white select-none">
      {/* 1. Centered Brand Content */}
      <div className="flex-1 flex flex-col items-center w-full pt-16 sm:pt-24 md:pt-36 lg:pt-48 pb-12">
        <div className="flex flex-col items-center w-full px-4 sm:px-8 text-center z-20 relative max-w-[900px] mx-auto">
          {/* Logo SVG */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 sm:mb-12"
          >
            <svg
              className="w-14 h-14 sm:w-20 sm:h-20"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M60 120C26.8629 120 0 93.1371 0 60V0C22.5654 0 42.2213 12.4569 52.4662 30.8691C38.4788 34.2089 28.0787 46.7902 28.0787 61.8006V63.1443C28.0787 79.9648 41.7146 93.6006 58.5353 93.6006H59.8789L59.8785 61.8006C59.8785 79.3633 74.1159 93.6006 91.6787 93.6006L91.6787 61.8006C91.6787 44.2783 77.5071 30.0661 60 30.0008L60 0H62.5352C94.2722 0 120 25.7279 120 57.4648V60C120 93.1371 93.1371 120 60 120Z"
                fill="white"
              />
            </svg>
          </motion.div>

          {/* Mission statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-white text-xs sm:text-sm md:text-[16px] w-full max-w-[420px] leading-[1.6] mb-6 sm:mb-10 uppercase tracking-wider mx-auto font-['Manrope',sans-serif]"
          >
            {t.faceSection.mission}
          </motion.p>

          {/* Cursive signature */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white text-[75px] sm:text-[100px] md:text-[120px] leading-none mb-6 sm:mb-8 font-['Marck_Script',cursive]"
          >
            S.P.D
          </motion.div>

          {/* Two paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-white leading-[1.6] mb-8 sm:mb-14 w-full flex flex-col items-center font-light font-['Manrope',sans-serif]"
          >
            <p className="mb-4 sm:mb-6 text-xs sm:text-sm md:text-[16px] w-full max-w-[420px] text-center">
              {t.faceSection.p1}
            </p>
            <p className="text-xs sm:text-sm md:text-[16px] w-full max-w-[420px] text-center">
              {t.faceSection.p2}
            </p>
          </motion.div>
        </div>
      </div>

      {/* 2. Bottom Video with Red Gradient Blend & Playback Controls */}
      <div className="relative w-full shrink-0 min-h-[220px] sm:min-h-[340px] md:min-h-[450px] flex items-center justify-center bg-[#FF0000] overflow-hidden">
        {/* Seamless Red Gradient at top */}
        <div className="absolute top-0 left-0 w-full h-[60px] sm:h-[100px] bg-gradient-to-b from-[#FF0000] to-transparent z-10 pointer-events-none" />

        {/* Video Player */}
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={VIDEO_SOURCES[sourceIndex]}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onClick={togglePlay}
            className="w-full h-auto max-h-[85vh] block object-contain cursor-pointer z-0"
          />
        ) : (
          /* Tech Fallback Interactive Neural Canvas */
          <div className="w-full h-[320px] sm:h-[450px] flex flex-col items-center justify-center relative overflow-hidden bg-black/40 text-center px-4">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full border-2 border-white/40 border-t-white animate-spin flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/20 animate-pulse" />
              </div>
              <p className="text-sm uppercase tracking-widest font-mono font-bold text-white/90">
                {t.faceSection.videoFallback}
              </p>
              <button
                onClick={handleRetry}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#FF0000] font-bold text-xs shadow-lg hover:scale-105 transition-transform cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>إعادة تحميل الفيديو / Reload Video</span>
              </button>
            </div>
          </div>
        )}

        {/* Floating Controls Bar (Play/Pause, Mute, Status) */}
        <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 shadow-2xl">
          <button
            type="button"
            onClick={togglePlay}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 translate-x-0.5" />}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <div className="hidden sm:flex items-center gap-1.5 px-2 text-[11px] font-mono text-white/80 border-l border-white/20 pl-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{isPlaying ? 'ACTIVE STREAM' : 'PAUSED'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
