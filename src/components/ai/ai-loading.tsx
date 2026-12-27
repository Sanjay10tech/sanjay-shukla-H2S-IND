'use client';

import { motion } from 'framer-motion';
import { Compass, Sparkles } from 'lucide-react';

interface AILoadingProps {
  message?: string;
}

export function AILoading({ message = 'CultureLens AI is thinking...' }: AILoadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="my-8 flex flex-col items-center justify-center rounded-[24px] border border-primary/10 bg-white py-14"
      role="status"
      aria-live="polite"
      aria-label="Loading AI response"
    >
      <div className="relative grid h-16 w-16 place-items-center rounded-[22px] bg-[#e8f0eb] text-primary">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 12, ease: 'linear' }}
        >
          <Compass size={29} strokeWidth={1.5} />
        </motion.div>
        <motion.span
          animate={{ scale: [1, 1.35, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-[#e6c175] text-[#132a21]"
        >
          <Sparkles size={12} />
        </motion.span>
      </div>
      <p className="mt-5 text-sm font-extrabold text-foreground">{message}</p>
      <div className="mt-3 flex gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <motion.span
            key={index}
            animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 1.1, delay: index * 0.18 }}
            className="h-1.5 w-1.5 rounded-full bg-primary"
          />
        ))}
      </div>
      <p className="mt-5 max-w-xs text-center text-xs text-muted-foreground">
        Grounding your plan in the details you shared.
      </p>
    </motion.div>
  );
}
