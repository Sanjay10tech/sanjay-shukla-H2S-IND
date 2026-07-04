'use client';

import { motion } from 'framer-motion';
import { Brain } from 'lucide-react';

interface AILoadingProps {
  message?: string;
}

const tips = [
  'Did you know? There are over 7,000 languages spoken worldwide.',
  'Fun fact: Japan has more than 20 ways to say "sorry".',
  'Cultural insight: In Thailand, the head is considered sacred.',
  'Did you know? The Silk Road connected cultures for over 1,500 years.',
  'Fun fact: In Finland, there are more saunas than cars.',
];

export function AILoading({ message = 'CultureLens AI is thinking...' }: AILoadingProps) {
  const randomTip = tips[Math.floor(Math.random() * tips.length)];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16"
      role="status"
      aria-live="polite"
      aria-label="Loading AI response"
    >
      <div className="relative">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10"
        >
          <Brain className="h-8 w-8 text-primary" aria-hidden="true" />
        </motion.div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="absolute -inset-2 rounded-2xl border-2 border-transparent border-t-primary"
        />
      </div>
      <p className="mt-6 text-sm font-medium text-foreground">{message}</p>
      <div className="mt-3 flex gap-1" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
            className="h-2 w-2 rounded-full bg-primary"
          />
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="mt-6 max-w-xs text-center text-xs text-muted-foreground/70"
      >
        💡 {randomTip}
      </motion.p>
    </motion.div>
  );
}
