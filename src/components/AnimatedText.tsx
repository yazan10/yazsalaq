import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface WordProps {
  key?: React.Key;
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function Word({ word, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block mx-[0.2em] my-[0.05em]">
      <span className="invisible pointer-events-none">{word}</span>
      <motion.span style={{ opacity }} className="absolute inset-0 select-none">
        {word}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const elementRef = useRef<HTMLParagraphElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: elementRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  const words = text.split(' ').filter(Boolean);
  const total = words.length;

  return (
    <p ref={elementRef} className={className} style={style}>
      {words.map((word, index) => {
        const start = index / total;
        const end = Math.min(1, start + 1 / total);
        return (
          <Word
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
