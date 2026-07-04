'use client';

import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { Container } from '@/components/ui/container';

export default function Loading() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10"
          >
            <Globe className="h-7 w-7 text-primary" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-sm text-muted-foreground"
          >
            Loading...
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}
