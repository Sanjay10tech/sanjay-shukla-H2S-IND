'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Send } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { AILoading, AIResult, AIError } from '@/components/ai';
import { useAIRequest } from '@/hooks/use-ai-request';

export default function FoodTrailPage() {
  const [location, setLocation] = useState('');
  const [dietary, setDietary] = useState('no restrictions');
  const [preferences, setPreferences] = useState('');
  const { result, isLoading, error, execute, reset } = useAIRequest();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get('q');
    if (query) setLocation(query);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim()) return;
    execute('/api/ai/food-trail', { location, dietary, preferences });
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
            <UtensilsCrossed className="h-7 w-7 text-primary" />
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Cultural Food Trail
          </h1>
          <p className="mt-2 text-muted-foreground">
            Follow culinary journeys that connect food with culture, history, and tradition.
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
                placeholder="e.g., Bangkok, Morocco, Mexico City"
                required
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="dietary" className="block text-sm font-medium text-foreground">
                  Dietary Preferences
                </label>
                <select
                  id="dietary"
                  value={dietary}
                  onChange={(e) => setDietary(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="no restrictions">No Restrictions</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="vegan">Vegan</option>
                  <option value="halal">Halal</option>
                  <option value="kosher">Kosher</option>
                  <option value="gluten-free">Gluten-Free</option>
                </select>
              </div>
              <div>
                <label htmlFor="preferences" className="block text-sm font-medium text-foreground">
                  Food Interests (optional)
                </label>
                <input
                  id="preferences"
                  type="text"
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  placeholder="e.g., street food, fine dining, desserts"
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full rounded-xl font-semibold">
              <Send className="mr-2 h-4 w-4" />
              Generate Food Trail
            </Button>
          </motion.form>
        )}

        {isLoading && <AILoading message="Crafting your culinary journey..." />}
        {error && <AIError message={error} onRetry={reset} />}
        {result && <AIResult content={result} onReset={reset} />}
      </Container>
    </section>
  );
}
