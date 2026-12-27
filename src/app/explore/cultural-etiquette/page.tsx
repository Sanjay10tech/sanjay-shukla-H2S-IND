'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Handshake, Send } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { AILoading, AIResult, AIError } from '@/components/ai';
import { useAIRequest } from '@/hooks/use-ai-request';

export default function CulturalEtiquettePage() {
  const [country, setCountry] = useState('');
  const [context, setContext] = useState('general');
  const { result, isLoading, error, execute, reset } = useAIRequest();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!country.trim()) return;
    execute('/api/ai/cultural-etiquette', { country, context });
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
            <Handshake className="h-7 w-7 text-primary" />
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Cultural Etiquette Guide
          </h1>
          <p className="mt-2 text-muted-foreground">
            Learn the do&apos;s and don&apos;ts of any culture before you visit.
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
              <label htmlFor="country" className="block text-sm font-medium text-foreground">
                Country or Region *
              </label>
              <input
                id="country"
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="e.g., South Korea, Saudi Arabia, France"
                required
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label htmlFor="context" className="block text-sm font-medium text-foreground">
                Context
              </label>
              <select
                id="context"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="general">General Travel</option>
                <option value="business">Business & Professional</option>
                <option value="dining">Dining & Restaurants</option>
                <option value="religious sites">Religious Sites</option>
                <option value="dating and relationships">Dating & Relationships</option>
                <option value="family visits">Family Visits</option>
              </select>
            </div>

            <Button type="submit" size="lg" className="w-full rounded-xl font-semibold">
              <Send className="mr-2 h-4 w-4" />
              Get Etiquette Guide
            </Button>
          </motion.form>
        )}

        {isLoading && <AILoading message="Compiling cultural etiquette..." />}
        {error && <AIError message={error} onRetry={reset} />}
        {result && <AIResult content={result} onReset={reset} />}
      </Container>
    </section>
  );
}
