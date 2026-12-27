'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Compass,
  Map,
  MapPin,
  Search,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SearchSuggestions } from '@/components/ui/search-suggestions';

const destinations = [
  {
    name: 'Jaipur',
    region: 'Rajasthan',
    image: '/images/jaipur.jpg',
    note: 'Palaces & pink-city lanes',
    href: '/explore/heritage-story?q=Jaipur',
  },
  {
    name: 'Varanasi',
    region: 'Uttar Pradesh',
    image: '/images/varanasi.jpg',
    note: 'Rituals along the Ganges',
    href: '/explore/heritage-story?q=Varanasi',
  },
  {
    name: 'Hampi',
    region: 'Karnataka',
    image: '/images/hampi.jpg',
    note: 'An empire in stone',
    href: '/explore/heritage-story?q=Hampi',
  },
  {
    name: 'Kerala',
    region: 'South India',
    image: '/images/kerala.jpg',
    note: 'Backwaters & slow living',
    href: '/explore/food-trail',
  },
  {
    name: 'Agra',
    region: 'Uttar Pradesh',
    image: '/images/taj-mahal-hero.jpg',
    note: 'Mughal craft & memory',
    href: '/explore/heritage-story?q=Taj%20Mahal',
  },
  {
    name: 'Udaipur',
    region: 'Rajasthan',
    image: '/images/udaipur.jpg',
    note: 'Palaces on the lake',
    href: '/explore/heritage-story?q=Udaipur',
  },
  {
    name: 'Indore',
    region: 'Madhya Pradesh',
    image: '/images/indore.jpg',
    note: 'Living heritage & street food',
    href: '/explore/food-trail',
  },
];

const experiences = [
  {
    icon: Sparkles,
    number: '01',
    title: 'Stories with a sense of place',
    text: 'Understand the people, craft and turning points behind a landmark.',
    href: '/explore/heritage-story',
    label: 'Explore heritage stories',
  },
  {
    icon: Utensils,
    number: '02',
    title: 'Follow the local table',
    text: 'Find the dishes and traditions that tell a region’s story.',
    href: '/explore/food-trail',
    label: 'Explore food trails',
  },
  {
    icon: Map,
    number: '03',
    title: 'Plan around what matters',
    text: 'Build a culturally rich itinerary around your pace and interests.',
    href: '/explore/trip-planner',
    label: 'Plan a journey',
  },
];

const reveal: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const router = useRouter();
  const search = useCallback(
    (value: string) => {
      if (!value.trim()) return;
      setQuery(value);
      setSuggestionsOpen(false);
      router.push(`/explore/cultural-dna?q=${encodeURIComponent(value.trim())}`);
    },
    [router]
  );

  return (
    <>
      <section
        className="relative isolate min-h-[690px] overflow-hidden bg-[#071a17] text-white sm:min-h-[760px] lg:min-h-[790px]"
        aria-labelledby="hero-heading"
      >
        <Image
          src="/images/taj-mahal-hero.jpg"
          alt="Taj Mahal reflected in its garden pool at Agra"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,22,18,.9)_0%,rgba(5,22,18,.72)_39%,rgba(5,22,18,.24)_100%),linear-gradient(0deg,rgba(5,22,18,.82)_0%,transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_68%_38%,transparent_0%,rgba(5,22,18,.1)_45%,rgba(5,22,18,.22)_100%)]"
        />
        <Container className="relative flex min-h-[690px] max-w-[1320px] flex-col justify-center pb-14 pt-20 sm:min-h-[760px] sm:pb-20 lg:min-h-[790px]">
          <motion.div initial="hidden" animate="visible" className="max-w-[750px]">
            <motion.div
              variants={reveal}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#102a23]/55 px-4 py-2 text-[11px] font-bold uppercase tracking-[.16em] text-white/90 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#e6c175]" /> Thoughtful journeys, powered by AI
            </motion.div>
            <motion.h1
              id="hero-heading"
              variants={reveal}
              className="max-w-[760px] text-[clamp(3rem,8vw,6.8rem)] font-semibold leading-[.98] tracking-[-.065em]"
            >
              Discover the{' '}
              <span className="font-display font-normal italic text-[#e6c175]">Soul</span> of Every
              Destination.
            </motion.h1>
            <motion.p
              variants={reveal}
              className="mt-6 max-w-xl text-base leading-7 text-white/76 sm:text-lg sm:leading-8"
            >
              Go beyond the postcard. Find the living stories, local flavours and traditions that
              make a place feel like nowhere else.
            </motion.p>
            <motion.div variants={reveal} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/explore">
                <Button
                  size="lg"
                  className="h-12 rounded-full bg-[#f3e5c7] px-6 font-extrabold text-[#142b22] shadow-lg hover:bg-white"
                >
                  Explore India <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/explore/trip-planner">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/35 bg-white/10 px-6 font-bold text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
                >
                  Plan my journey <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.55 }}
            className="relative mt-12 max-w-[750px]"
          >
            <form
              onSubmit={(event) => {
                event.preventDefault();
                search(query);
              }}
              role="search"
              aria-label="Discover a destination"
              className="relative flex flex-col gap-2 rounded-[22px] border border-white/30 bg-[#fffefa] p-2 text-foreground shadow-[0_25px_70px_rgb(0_0_0_/_24%)] sm:flex-row sm:items-center sm:rounded-full sm:pl-5"
            >
              <MapPin className="ml-2 hidden h-5 w-5 shrink-0 text-primary sm:block" />
              <div className="min-w-0 flex-1 px-3 sm:px-2">
                <label htmlFor="destination-search" className="sr-only">
                  Destination or cultural interest
                </label>
                <input
                  id="destination-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onFocus={() => setSuggestionsOpen(true)}
                  onBlur={() => window.setTimeout(() => setSuggestionsOpen(false), 120)}
                  placeholder="Where would you like to begin?"
                  autoComplete="off"
                  className="h-12 w-full border-0 bg-transparent px-1 text-sm font-semibold shadow-none focus:ring-0 sm:h-12 sm:text-[15px]"
                />
              </div>
              <Button type="submit" className="h-12 rounded-full px-6 font-bold">
                <Search className="mr-2 h-4 w-4" /> Discover
              </Button>
            </form>
            <SearchSuggestions
              query={query}
              onSelect={search}
              isVisible={suggestionsOpen}
              onClose={() => setSuggestionsOpen(false)}
            />
            <p className="mt-3 pl-2 text-xs font-medium text-white/65">
              Try Jaipur, Hampi, Varanasi or a story you want to understand.
            </p>
          </motion.div>
          <div className="absolute bottom-7 right-0 hidden items-center gap-3 text-xs font-semibold tracking-wide text-white/70 xl:flex">
            <span className="h-px w-10 bg-[#e1bd72]" /> 27.1751° N · AGRA, INDIA{' '}
            <ArrowDownRight size={15} />
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28" aria-labelledby="destinations-heading">
        <Container className="max-w-[1320px]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-70px' }}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <motion.div variants={reveal}>
              <span className="eyebrow">Places with a pulse</span>
              <h2
                id="destinations-heading"
                className="section-title mt-4 max-w-2xl text-3xl font-semibold sm:text-5xl"
              >
                India, through a more{' '}
                <span className="font-display font-normal italic text-primary">human lens.</span>
              </h2>
            </motion.div>
            <motion.div variants={reveal}>
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-primary transition-all hover:gap-3"
              >
                All destinations <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.slice(0, 4).map((place, index) => (
              <motion.div
                key={place.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.07, duration: 0.5 }}
              >
                <Link
                  href={place.href}
                  className={`group relative block overflow-hidden rounded-[24px] bg-[#18382e] ${index === 0 ? 'aspect-[.83] sm:row-span-2 lg:aspect-[.72]' : 'aspect-[1.18]'}`}
                >
                  <Image
                    src={place.image}
                    alt={`${place.name}, ${place.region}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071a17]/85 via-[#071a17]/5 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[.18em] text-white/75">
                      <MapPin size={12} />
                      {place.region}
                    </div>
                    <h3 className="text-2xl font-semibold tracking-[-.04em]">{place.name}</h3>
                    <div className="mt-1 flex items-center justify-between gap-2 text-sm text-white/75">
                      <span>{place.note}</span>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/40 transition-all group-hover:border-white group-hover:bg-white group-hover:text-primary">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {destinations.slice(4).map((place) => (
              <Link
                href={place.href}
                key={place.name}
                className="group flex min-w-0 max-w-full items-center gap-3 overflow-hidden rounded-[20px] border border-[#064e3b]/10 bg-white p-2.5 transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-lg sm:gap-4 sm:p-3"
              >
                <span className="relative h-[78px] w-[88px] shrink-0 overflow-hidden rounded-[14px]">
                  <Image
                    src={place.image}
                    alt=""
                    fill
                    sizes="88px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold tracking-tight">{place.name}</span>
                  <span className="mt-1 block truncate text-xs text-muted-foreground">
                    {place.note}
                  </span>
                </span>
                <ArrowUpRight size={16} className="mr-2 shrink-0 text-primary" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#f0f2ec] py-20 sm:py-28" aria-labelledby="experience-heading">
        <Container className="max-w-[1320px]">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <div>
              <span className="eyebrow">A better way to go</span>
              <h2
                id="experience-heading"
                className="section-title mt-4 text-3xl font-semibold sm:text-5xl"
              >
                A journey that starts with{' '}
                <span className="font-display font-normal italic text-primary">curiosity.</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-muted-foreground lg:justify-self-end">
              Our AI tools bring practical planning together with context from local culture. Choose
              a direction, then follow what draws you in.
            </p>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {experiences.map(({ icon: Icon, ...item }, index) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.08 }}
                className="group rounded-[24px] border border-[#064e3b]/10 bg-[#fffefa] p-6 sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#e8f0eb] text-primary">
                    <Icon size={21} />
                  </span>
                  <span className="font-display text-3xl text-[#c6cfc8]">{item.number}</span>
                </div>
                <h3 className="mt-8 text-xl font-extrabold tracking-[-.04em]">{item.title}</h3>
                <p className="mt-2 min-h-[52px] text-sm leading-6 text-muted-foreground">
                  {item.text}
                </p>
                <Link
                  href={item.href}
                  aria-label={item.label}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-primary"
                >
                  Explore{' '}
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28" aria-labelledby="culture-story-heading">
        <Container className="max-w-[1320px]">
          <div className="grid overflow-hidden rounded-[30px] bg-[#0b2b23] text-white lg:grid-cols-[1fr_1fr]">
            <div className="relative min-h-[360px] lg:min-h-[530px]">
              <Image
                src="/images/hampi.jpg"
                alt="Ancient temple architecture and stone ruins at Hampi"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071a17]/45 to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-full border border-white/25 bg-[#071a17]/45 px-4 py-2 text-xs font-bold text-white backdrop-blur">
                Hampi · Karnataka
              </div>
            </div>
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14 lg:py-16">
              <span className="eyebrow !text-[#e6c175]">More than a monument</span>
              <h2
                id="culture-story-heading"
                className="section-title mt-5 text-3xl font-semibold sm:text-4xl"
              >
                Every place has a story.{' '}
                <span className="font-display font-normal italic text-[#e6c175]">
                  Let’s listen.
                </span>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-white/67">
                Explore heritage with care: learn the context, notice the details and make room for
                the traditions still shaping everyday life.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/explore/heritage-story">
                  <Button className="h-11 rounded-full bg-[#e6c175] px-5 font-bold text-[#0b2b23] hover:bg-[#f4dc9e]">
                    Read a heritage story <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link
                  href="/explore/map"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  <Compass size={16} /> Open the map
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6 text-xs text-white/55">
                <AudioLines size={16} className="text-[#e6c175]" /> Voice tours are available in
                English and Hindi.
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28" aria-labelledby="how-heading">
        <Container className="max-w-[1320px]">
          <div className="flex flex-col gap-4 border-b border-[#064e3b]/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">How it works</span>
              <h2
                id="how-heading"
                className="section-title mt-3 text-3xl font-semibold sm:text-4xl"
              >
                From “where?” to{' '}
                <span className="font-display italic text-primary">why it matters.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              A few simple steps bring your next cultural journey into focus.
            </p>
          </div>
          <div className="grid gap-7 pt-8 sm:grid-cols-3">
            {[
              ['01', 'Choose a place', 'Search a destination or follow a cultural interest.'],
              [
                '02',
                'Build your context',
                'Explore stories, food, etiquette and local discoveries.',
              ],
              [
                '03',
                'Make it yours',
                'Use the AI trip planner to shape an itinerary around your interests.',
              ],
            ].map(([number, title, text]) => (
              <div className="flex gap-4" key={number}>
                <span className="font-display text-2xl italic text-[#b89653]">{number}</span>
                <div>
                  <h3 className="font-extrabold tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="px-3 pb-8 sm:px-5 sm:pb-10">
        <div className="relative mx-auto max-w-[1390px] overflow-hidden rounded-[30px] bg-[#dce7dc] px-6 py-12 text-center sm:px-10 sm:py-16">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-28 h-72 w-72 rounded-full border border-primary/10"
          />
          <div
            aria-hidden="true"
            className="absolute -right-5 -top-16 h-52 w-52 rounded-full border border-primary/10"
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="eyebrow">The road is yours</span>
            <h2 className="section-title mt-4 text-3xl font-semibold sm:text-5xl">
              Make room for the{' '}
              <span className="font-display font-normal italic text-primary">unexpected.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-[#52645a]">
              Start with a place you love. We’ll help you discover the details that make it
              memorable.
            </p>
            <Link href="/explore">
              <Button className="mt-7 h-12 rounded-full px-6 font-extrabold">
                Start exploring <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
