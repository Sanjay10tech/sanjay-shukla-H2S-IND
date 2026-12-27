'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Send } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { AILoading, AIResult, AIError } from '@/components/ai';
import { useAIRequest } from '@/hooks/use-ai-request';

export default function HeritageStoryPage() {
  const [topic, setTopic] = useState('');
  const [region, setRegion] = useState('');
  const [era, setEra] = useState('');
  const { result, isLoading, error, execute, reset } = useAIRequest();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get('q');
    if (query) setTopic(query);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    execute('/api/ai/heritage-story', { topic, region, era });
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
            <BookOpen className="h-7 w-7 text-primary" />
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            AI Heritage Stories
          </h1>
          <p className="mt-2 text-muted-foreground">
            Experience cultural heritage through immersive, AI-crafted narratives.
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
              <label htmlFor="topic" className="block text-sm font-medium text-foreground">
                Topic or Heritage *
              </label>
              <input
                id="topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Silk Road Trade, Angkor Wat, Celtic Druids"
                required
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="region" className="block text-sm font-medium text-foreground">
                  Region (optional)
                </label>
                <input
                  id="region"
                  type="text"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder="e.g., Southeast Asia, Europe"
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label htmlFor="era" className="block text-sm font-medium text-foreground">
                  Era (optional)
                </label>
                <input
                  id="era"
                  type="text"
                  value={era}
                  onChange={(e) => setEra(e.target.value)}
                  placeholder="e.g., Ancient, Medieval, 19th Century"
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full rounded-xl font-semibold">
              <Send className="mr-2 h-4 w-4" />
              Generate Heritage Story
            </Button>
          </motion.form>
        )}

        {isLoading && <AILoading message="Weaving a heritage narrative..." />}
        {error && <AIError message={error} onRetry={reset} />}
        {result && <AIResult content={result} onReset={reset} />}
      </Container>
    </section>
  );
}
