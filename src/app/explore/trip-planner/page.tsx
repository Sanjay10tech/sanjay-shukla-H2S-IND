'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, Send } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { AILoading, AIResult, AIError } from '@/components/ai';
import { useAIRequest } from '@/hooks/use-ai-request';

export default function TripPlannerPage() {
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('5 days');
  const [interests, setInterests] = useState('');
  const [budget, setBudget] = useState('moderate');
  const { result, isLoading, error, execute, reset } = useAIRequest();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;
    execute('/api/ai/trip-planner', { destination, duration, interests, budget });
  };

  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10">
            <Map className="h-7 w-7 text-blue-600" />
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            AI Trip Planner
          </h1>
          <p className="mt-2 text-muted-foreground">
            Plan a culturally immersive trip with AI-powered itineraries and local insights.
          </p>
        </motion.div>

        {!result && !isLoading && !error && (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="mt-10 space-y-5 rounded-2xl border border-border/60 bg-card p-6 sm:p-8"
          >
            <div>
              <label htmlFor="destination" className="block text-sm font-medium text-foreground">
                Destination *
              </label>
              <input
                id="destination"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g., Kyoto, Japan"
                required
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="duration" className="block text-sm font-medium text-foreground">
                  Duration
                </label>
                <select
                  id="duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="2 days">2 Days</option>
                  <option value="3 days">3 Days</option>
                  <option value="5 days">5 Days</option>
                  <option value="7 days">7 Days</option>
                  <option value="10 days">10 Days</option>
                  <option value="14 days">14 Days</option>
                </select>
              </div>
              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-foreground">
                  Budget
                </label>
                <select
                  id="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="budget">Budget</option>
                  <option value="moderate">Moderate</option>
                  <option value="luxury">Luxury</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="interests" className="block text-sm font-medium text-foreground">
                Interests (optional)
              </label>
              <input
                id="interests"
                type="text"
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                placeholder="e.g., temples, street food, local festivals, art"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <Button type="submit" size="lg" className="w-full rounded-xl font-semibold">
              <Send className="mr-2 h-4 w-4" />
              Generate Trip Plan
            </Button>
          </motion.form>
        )}

        {isLoading && <AILoading message="Planning your cultural journey..." />}
        {error && <AIError message={error} onRetry={reset} />}
        {result && <AIResult content={result} onReset={reset} />}
      </Container>
    </section>
  );
}
