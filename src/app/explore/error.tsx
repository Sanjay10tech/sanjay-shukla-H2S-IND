'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, RotateCcw, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export default function ExploreError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Explore Error:', error);
  }, [error]);

  return (
    <section className="flex min-h-[60vh] items-center py-20">
      <Container className="max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10">
            <Globe className="h-8 w-8 text-amber-600" />
          </div>
          <h1 className="mt-6 text-2xl font-bold text-foreground">Exploration Interrupted</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            We hit a bump while loading this page. This might be a temporary issue.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button onClick={reset} className="w-full rounded-xl gap-2 sm:w-auto">
              <RotateCcw className="h-4 w-4" />
              Retry
            </Button>
            <Link href="/explore">
              <Button variant="outline" className="w-full rounded-xl gap-2 sm:w-auto">
                <ArrowLeft className="h-4 w-4" />
                Back to Explore
              </Button>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
