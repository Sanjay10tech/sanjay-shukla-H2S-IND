'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Map, Sparkles, UsersRound } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { AILoading, AIResult, AIError } from '@/components/ai';
import { useAIRequest } from '@/hooks/use-ai-request';

const interestOptions = ['Heritage', 'Food & markets', 'Nature', 'Craft', 'Local life'];

export default function TripPlannerPage() {
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('5 days');
  const [interests, setInterests] = useState('');
  const [selected, setSelected] = useState<string[]>(['Heritage', 'Food & markets']);
  const [budget, setBudget] = useState('moderate');
  const [travellers, setTravellers] = useState('2');
  const [date, setDate] = useState('');
  const { result, isLoading, error, execute, reset, saveToFavorites } = useAIRequest();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get('q');
    if (query) setDestination(query);
  }, []);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!destination.trim()) return;
    const travelContext = [
      `${travellers} traveller${travellers === '1' ? '' : 's'}`,
      date ? `starting ${date}` : '',
      selected.join(', '),
      interests.trim(),
    ]
      .filter(Boolean)
      .join('; ');
    execute('/api/ai/trip-planner', {
      destination: destination.trim(),
      duration,
      interests: travelContext,
      budget,
    });
  }

  return (
    <section className="page-wrap relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 top-12 h-96 w-96 rounded-full border border-primary/10"
      />
      <Container className="relative max-w-[1040px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end"
        >
          <div>
            <span className="eyebrow">A route shaped around you</span>
            <h1 className="section-title mt-3 text-4xl font-semibold sm:text-5xl">
              Plan a more{' '}
              <span className="font-display font-normal italic text-primary">meaningful</span>{' '}
              journey.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
              Share what you love. Gemini will build a day-by-day cultural itinerary using the real
              details you provide.
            </p>
          </div>
          <span className="hidden h-14 w-14 place-items-center rounded-[20px] bg-[#e8f0eb] text-primary sm:grid">
            <Map size={24} />
          </span>
        </motion.div>
        {!result && !isLoading && !error && (
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={submit}
            className="surface-panel rounded-[26px] p-5 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label
                htmlFor="destination"
                className="text-xs font-extrabold uppercase tracking-[.1em] text-foreground/65 sm:col-span-2"
              >
                Where to?
                <input
                  id="destination"
                  type="text"
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                  placeholder="e.g. Jaipur, Rajasthan"
                  required
                  className="mt-2 h-12 w-full px-4 text-sm font-semibold normal-case tracking-normal"
                />
              </label>
              <label
                htmlFor="duration"
                className="text-xs font-extrabold uppercase tracking-[.1em] text-foreground/65"
              >
                Trip length
                <select
                  id="duration"
                  value={duration}
                  onChange={(event) => setDuration(event.target.value)}
                  className="mt-2 h-12 w-full px-4 text-sm font-semibold normal-case tracking-normal"
                >
                  <option>2 days</option>
                  <option>3 days</option>
                  <option>5 days</option>
                  <option>7 days</option>
                  <option>10 days</option>
                  <option>14 days</option>
                </select>
              </label>
              <label
                htmlFor="budget"
                className="text-xs font-extrabold uppercase tracking-[.1em] text-foreground/65"
              >
                Travel style
                <select
                  id="budget"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  className="mt-2 h-12 w-full px-4 text-sm font-semibold normal-case tracking-normal"
                >
                  <option value="budget">Thoughtful on a budget</option>
                  <option value="moderate">Comfortable & considered</option>
                  <option value="luxury">A little more indulgent</option>
                </select>
              </label>
              <label
                htmlFor="travellers"
                className="text-xs font-extrabold uppercase tracking-[.1em] text-foreground/65"
              >
                Travellers
                <span className="relative mt-2 block">
                  <UsersRound className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                  <input
                    id="travellers"
                    type="number"
                    min="1"
                    max="20"
                    value={travellers}
                    onChange={(event) => setTravellers(event.target.value)}
                    className="h-12 w-full pl-11 pr-4 text-sm font-semibold"
                  />
                </span>
              </label>
              <label
                htmlFor="start-date"
                className="text-xs font-extrabold uppercase tracking-[.1em] text-foreground/65"
              >
                Start date{' '}
                <span className="font-medium normal-case tracking-normal text-muted-foreground">
                  (optional)
                </span>
                <span className="relative mt-2 block">
                  <CalendarDays className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                  <input
                    id="start-date"
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className="h-12 w-full pl-11 pr-4 text-sm font-semibold"
                  />
                </span>
              </label>
            </div>
            <fieldset className="mt-6">
              <legend className="text-xs font-extrabold uppercase tracking-[.1em] text-foreground/65">
                What draws you in?
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {interestOptions.map((interest) => {
                  const active = selected.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setSelected((current) =>
                          active
                            ? current.filter((item) => item !== interest)
                            : [...current, interest]
                        )
                      }
                      className={`rounded-full border px-4 py-2.5 text-xs font-bold transition-colors ${active ? 'border-primary bg-primary text-white' : 'border-border bg-white text-foreground/65 hover:border-primary/30 hover:text-primary'}`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <label
              htmlFor="custom-interests"
              className="mt-5 block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/65"
            >
              Anything else?{' '}
              <span className="font-medium normal-case tracking-normal text-muted-foreground">
                (optional)
              </span>
              <input
                id="custom-interests"
                type="text"
                value={interests}
                onChange={(event) => setInterests(event.target.value)}
                placeholder="A festival, a neighbourhood, a dish…"
                className="mt-2 h-12 w-full px-4 text-sm font-medium normal-case tracking-normal"
              />
            </label>
            <Button
              type="submit"
              size="lg"
              disabled={!destination.trim()}
              className="mt-7 h-12 w-full rounded-full font-extrabold sm:w-auto sm:px-7"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Build my itinerary <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <p className="mt-3 text-xs text-muted-foreground">
              AI recommendations are a starting point. Check opening times and local advice before
              you travel.
            </p>
          </motion.form>
        )}
        {isLoading && <AILoading message="Finding the rhythm of your journey…" />}
        {error && <AIError message={error} onRetry={reset} />}
        {result && (
          <AIResult
            content={result}
            onReset={reset}
            onSave={() =>
              saveToFavorites('trip-planner', `Trip to ${destination}`, {
                destination,
                duration,
                interests: [
                  `${travellers} traveller${travellers === '1' ? '' : 's'}`,
                  date ? `starting ${date}` : '',
                  selected.join(', '),
                  interests.trim(),
                ]
                  .filter(Boolean)
                  .join('; '),
                budget,
              })
            }
          />
        )}
      </Container>
    </section>
  );
}
