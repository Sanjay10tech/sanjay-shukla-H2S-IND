'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Dna, Send } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { AILoading, AIResult, AIError } from '@/components/ai';
import { useAIRequest } from '@/hooks/use-ai-request';

export default function CulturalDNAPage() {
  const [culture, setCulture] = useState('');
  const [aspects, setAspects] = useState('');
  const { result, isLoading, error, execute, reset } = useAIRequest();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get('q');
    if (query) setCulture(query);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!culture.trim()) return;
    execute('/api/ai/cultural-dna', { culture, aspects });
  };

  return (
    <section className="page-wrap">
      <Container className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e8f0eb]">
            <Dna className="h-7 w-7 text-primary" />
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Cultural DNA Report
          </h1>
          <p className="mt-2 text-muted-foreground">
            Get a comprehensive genetic-style analysis of any culture&apos;s core identity.
          </p>
        </motion.div>

        {!result && !isLoading && !error && (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="mt-10 space-y-5 rounded-[26px] border border-primary/10 bg-white p-6 shadow-[0_18px_50px_rgb(7_26_23_/_5%)] sm:p-8"
          >
            <div>
              <label htmlFor="culture" className="block text-sm font-medium text-foreground">
                Culture or Region *
              </label>
              <input
                id="culture"
                type="text"
                value={culture}
                onChange={(e) => setCulture(e.target.value)}
                placeholder="e.g., Japanese, Maori, Brazilian, Rajasthani"
                required
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label htmlFor="aspects" className="block text-sm font-medium text-foreground">
                Focus Areas (optional)
              </label>
              <input
                id="aspects"
                type="text"
                value={aspects}
                onChange={(e) => setAspects(e.target.value)}
                placeholder="e.g., spirituality, food culture, family values, art"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <Button type="submit" size="lg" className="w-full rounded-xl font-semibold">
              <Send className="mr-2 h-4 w-4" />
              Generate DNA Report
            </Button>
          </motion.form>
        )}

        {isLoading && <AILoading message="Analyzing cultural DNA..." />}
        {error && <AIError message={error} onRetry={reset} />}
        {result && <AIResult content={result} onReset={reset} />}
      </Container>
    </section>
  );
}
