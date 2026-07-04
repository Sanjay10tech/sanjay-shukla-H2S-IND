'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Compass, Home, ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <Container className="max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10"
          >
            <Compass className="h-10 w-10 text-primary" />
          </motion.div>
          <h1 className="mt-6 text-5xl font-extrabold text-foreground">404</h1>
          <h2 className="mt-2 text-xl font-semibold text-foreground">
            Lost in Translation
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist — perhaps it&apos;s a cultural
            gem yet to be discovered.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/">
              <Button className="w-full rounded-xl gap-2 sm:w-auto">
                <Home className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <Link href="/explore">
              <Button variant="outline" className="w-full rounded-xl gap-2 sm:w-auto">
                <ArrowLeft className="h-4 w-4" />
                Explore Cultures
              </Button>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
