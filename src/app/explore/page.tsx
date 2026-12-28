'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Heart, List, Map, MapPin, Search, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { TravelTools } from './travel-tools';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/auth-provider';

const places = [
  {
    name: 'Jaipur',
    state: 'Rajasthan',
    image: '/images/jaipur.jpg',
    category: 'Heritage',
    intro: 'Hawa Mahal, pink streets and craft courtyards.',
    route: '/explore/heritage-story',
  },
  {
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    image: '/images/varanasi.jpg',
    category: 'Living culture',
    intro: 'A river city shaped by ritual, music and memory.',
    route: '/explore/cultural-etiquette',
  },
  {
    name: 'Hampi',
    state: 'Karnataka',
    image: '/images/hampi.jpg',
    category: 'Heritage',
    intro: 'The remarkable stone landscape of Vijayanagara.',
    route: '/explore/heritage-story',
  },
  {
    name: 'Kerala',
    state: 'South India',
    image: '/images/kerala.jpg',
    category: 'Nature',
    intro: 'Backwaters, spice routes and coastal kitchens.',
    route: '/explore/food-trail',
  },
  {
    name: 'Agra',
    state: 'Uttar Pradesh',
    image: '/images/taj-mahal-hero.jpg',
    category: 'Heritage',
    intro: 'Mughal architecture and the craft of marble.',
    route: '/explore/heritage-story',
  },
  {
    name: 'Udaipur',
    state: 'Rajasthan',
    image: '/images/udaipur.jpg',
    category: 'Heritage',
    intro: 'Lakefront palaces and Mewar traditions.',
    route: '/explore/hidden-gems',
  },
  {
    name: 'Indore',
    state: 'Madhya Pradesh',
    image: '/images/indore.jpg',
    category: 'Food',
    intro: 'Rajwada, evening markets and beloved street food.',
    route: '/explore/food-trail',
  },
];
const filters = ['All places', 'Heritage', 'Living culture', 'Nature', 'Food'];

function SavePlace({ place }: { place: (typeof places)[number] }) {
  const { user } = useAuth();
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  async function toggle() {
    if (!user) {
      router.push('/auth/login');
      return;
    }
    if (saved || saving) return;
    setSaving(true);
    try {
      const response = await fetch('/api/user/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feature_type: 'destination',
          title: place.name,
          query_params: { destination: place.name, state: place.state },
          ai_response: place.intro,
        }),
      });
      if (!response.ok) throw new Error('Could not save this destination. Please try again.');
      setSaved(true);
      toast.success(`${place.name} saved to your journeys`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not save this destination.');
    } finally {
      setSaving(false);
    }
  }
  return (
    <button
      type="button"
      aria-label={saved ? `${place.name} saved` : `Save ${place.name}`}
      aria-pressed={saved}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void toggle();
      }}
      className={`grid h-10 w-10 place-items-center rounded-full border backdrop-blur-md transition-all ${saved ? 'border-white bg-[#e6c175] text-[#18352b]' : 'border-white/50 bg-[#071a17]/20 text-white hover:bg-white hover:text-primary'}`}
    >
      <Heart
        size={17}
        fill={saved ? 'currentColor' : 'none'}
        className={saving ? 'animate-pulse' : ''}
      />
    </button>
  );
}

export default function ExplorePage() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All places');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const visible = useMemo(
    () =>
      places.filter(
        (place) =>
          (filter === 'All places' || place.category === filter) &&
          `${place.name} ${place.state} ${place.intro}`.toLowerCase().includes(query.toLowerCase())
      ),
    [filter, query]
  );

  return (
    <>
      <section className="relative overflow-hidden bg-[#edf1e9] pb-12 pt-14 sm:pb-16 sm:pt-20">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-44 h-[420px] w-[420px] rounded-full border border-primary/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-5 -top-28 h-[310px] w-[310px] rounded-full border border-primary/10"
        />
        <Container className="relative max-w-[1320px]">
          <div className="max-w-3xl">
            <span className="eyebrow">A country of many worlds</span>
            <h1 className="section-title mt-4 text-4xl font-semibold sm:text-6xl">
              Find your way into{' '}
              <span className="font-display font-normal italic text-primary">the story.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
              Browse places, then choose how you want to experience them—from a local food trail to
              the history held in a stone doorway.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="flex h-12 max-w-lg flex-1 items-center gap-3 rounded-full border border-primary/10 bg-white px-4 shadow-sm">
              <Search size={18} className="shrink-0 text-primary" />
              <span className="sr-only">Search destinations</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search a place, region or feeling…"
                className="h-full w-full border-0 bg-transparent text-sm shadow-none focus:ring-0"
              />
            </label>
            <Link href="/explore/map">
              <Button
                variant="outline"
                className="h-12 rounded-full border-primary/15 bg-white px-5"
              >
                <Map size={16} className="mr-2" /> Open cultural map
              </Button>
            </Link>
            <Link href="/explore/hidden-gems" className="inline-flex h-12 items-center justify-center rounded-full border border-primary/15 bg-white px-5 text-sm font-bold text-primary hover:bg-secondary">Hidden gems</Link>
            <Link href="/explore/local-artisans" className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-5 text-sm font-bold text-white hover:bg-primary/90">Local artisans</Link>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16" aria-labelledby="places-heading">
        <Container className="max-w-[1320px]">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Curated starting points</span>
              <h2
                id="places-heading"
                className="section-title mt-3 text-3xl font-semibold sm:text-4xl"
              >
                Explore by place
              </h2>
            </div>
            <div
              className="flex items-center gap-2 self-start sm:self-auto"
              aria-label="Destination display options"
            >
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={view === 'grid'}
                onClick={() => setView('grid')}
                className={`grid h-10 w-10 place-items-center rounded-full border ${view === 'grid' ? 'border-primary bg-primary text-white' : 'border-border bg-white text-muted-foreground'}`}
              >
                <span className="grid grid-cols-2 gap-1">
                  {[1, 2, 3, 4].map((x) => (
                    <span className="h-1.5 w-1.5 rounded-[2px] bg-current" key={x} />
                  ))}
                </span>
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={view === 'list'}
                onClick={() => setView('list')}
                className={`grid h-10 w-10 place-items-center rounded-full border ${view === 'list' ? 'border-primary bg-primary text-white' : 'border-border bg-white text-muted-foreground'}`}
              >
                <List size={17} />
              </button>
            </div>
          </div>
          <div
            className="mt-6 flex gap-2 overflow-x-auto pb-2"
            role="group"
            aria-label="Filter destinations"
          >
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-extrabold transition-colors ${filter === item ? 'border-primary bg-primary text-white' : 'border-border bg-white text-foreground/65 hover:border-primary/25 hover:text-primary'}`}
              >
                {item}
              </button>
            ))}
          </div>
          <motion.div
            layout
            className={`mt-5 grid gap-4 ${view === 'grid' ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}
          >
            <AnimatePresence mode="popLayout">
              {visible.map((place, index) => (
                <motion.article
                  key={place.name}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, delay: Math.min(index * 0.035, 0.2) }}
                  className={`group relative overflow-hidden rounded-[23px] border border-primary/10 bg-white shadow-[0_12px_34px_rgb(7_26_23_/_4%)] transition-shadow hover:shadow-[0_20px_48px_rgb(7_26_23_/_12%)] ${view === 'list' ? 'flex min-h-[155px] flex-row' : ''}`}
                >
                  <Link
                    href={`${place.route}?q=${encodeURIComponent(place.name)}`}
                    className={`relative block overflow-hidden bg-[#dfe7de] ${view === 'list' ? 'aspect-[1.1] w-[36%] shrink-0 sm:w-[230px]' : 'aspect-[1.24]'}`}
                  >
                    <Image
                      src={place.image}
                      alt={`${place.name}, ${place.state}`}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071a17]/58 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[.14em] text-white/85">
                      <MapPin size={12} />
                      {place.state}
                    </span>
                  </Link>
                  <div
                    className={`flex min-w-0 flex-1 flex-col ${view === 'grid' ? 'p-4' : 'justify-center p-4 sm:p-6'}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-[.14em] text-primary">
                          {place.category}
                        </span>
                        <Link
                          href={`${place.route}?q=${encodeURIComponent(place.name)}`}
                          className="mt-1 block text-xl font-extrabold tracking-[-.045em] hover:text-primary"
                        >
                          {place.name}
                        </Link>
                      </div>
                      <SavePlace place={place} />
                    </div>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">{place.intro}</p>
                    <Link
                      href={`${place.route}?q=${encodeURIComponent(place.name)}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-primary"
                    >
                      Open story <ArrowRight size={13} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
          {visible.length === 0 && (
            <div className="mt-6 rounded-3xl border border-dashed border-primary/20 bg-white p-10 text-center">
              <MapPin className="mx-auto text-primary" />
              <h3 className="mt-3 font-extrabold">No places match that search yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Try another destination or choose a different category.
              </p>
              <button
                onClick={() => {
                  setQuery('');
                  setFilter('All places');
                }}
                className="mt-4 text-sm font-extrabold text-primary"
              >
                Clear filters
              </button>
            </div>
          )}
        </Container>
      </section>

      <section className="border-y border-primary/5 bg-white py-14 sm:py-16">
        <Container className="max-w-[1320px]">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Bring the place to life</span>
              <h2 className="section-title mt-3 text-3xl font-semibold sm:text-4xl">
                Choose your kind of discovery
              </h2>
            </div>
            <Link
              href="/explore/trip-planner"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-primary"
            >
              Build an itinerary <ArrowUpRight size={16} />
            </Link>
          </div>
          <TravelTools />
        </Container>
      </section>
      <section className="py-14 sm:py-20">
        <Container className="max-w-[1320px]">
          <div className="rounded-[26px] bg-primary px-6 py-8 text-white sm:flex sm:items-center sm:justify-between sm:px-9">
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.15em] text-[#e7c779]">
                <Sparkles size={14} /> Your next chapter
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                A good trip begins with a better question.
              </h2>
            </div>
            <Link
              href="/explore/trip-planner"
              className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#f0dfb8] px-5 text-sm font-extrabold text-primary transition hover:bg-white sm:mt-0"
            >
              Plan with AI <ArrowRight size={15} />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
