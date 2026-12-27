'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Gem, Send } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { AILoading, AIResult, AIError } from '@/components/ai';
import { useAIRequest } from '@/hooks/use-ai-request';

export default function HiddenGemsPage() {
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('all');
  const { result, isLoading, error, execute, reset } = useAIRequest();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get('q');
    if (query) setLocation(query);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim()) return;
    execute('/api/ai/hidden-gems', { location, category });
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
            <Gem className="h-7 w-7 text-primary" />
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Hidden Gems
          </h1>
          <p className="mt-2 text-muted-foreground">
            Discover off-the-beaten-path cultural treasures that most travelers never find.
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
              <label htmlFor="location" className="block text-sm font-medium text-foreground">
                Location *
              </label>
              <input
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Rajasthan, Peru, Southern Italy"
                required
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-foreground">
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="all">All Categories</option>
                <option value="historical sites">Historical Sites</option>
                <option value="nature and landscapes">Nature & Landscapes</option>
                <option value="art and museums">Art & Museums</option>
                <option value="local markets">Local Markets</option>
                <option value="spiritual places">Spiritual Places</option>
              </select>
            </div>

            <Button type="submit" size="lg" className="w-full rounded-xl font-semibold">
              <Send className="mr-2 h-4 w-4" />
              Discover Hidden Gems
            </Button>
          </motion.form>
        )}

        {isLoading && <AILoading message="Uncovering hidden treasures..." />}
        {error && <AIError message={error} onRetry={reset} />}
        {result && <AIResult content={result} onReset={reset} />}
      </Container>
    </section>
  );
}
