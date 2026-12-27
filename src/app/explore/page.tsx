'use client';

import Link from 'next/link';
import { TravelTools } from './travel-tools';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  Map,
  Dna,
  BookOpen,
  Gem,
  UtensilsCrossed,
  Handshake,
  Globe,
} from 'lucide-react';
import { Container } from '@/components/ui/container';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

const features = [
  {
    href: '/explore/trip-planner',
    icon: Map,
    title: 'AI Trip Planner',
    description: 'Plan culturally immersive trips with AI-curated itineraries, local tips, and hidden experiences.',
    color: 'from-blue-500/10 to-cyan-500/10',
    iconColor: 'text-blue-600',
  },
  {
    href: '/explore/cultural-dna',
    icon: Dna,
    title: 'Cultural DNA Report',
    description: 'Get a deep analysis of any culture — values, traditions, social structures, and evolution.',
    color: 'from-violet-500/10 to-purple-500/10',
    iconColor: 'text-violet-600',
  },
  {
    href: '/explore/heritage-story',
    icon: BookOpen,
    title: 'Heritage Stories',
    description: 'Immersive narratives that bring cultural heritage to life through expert storytelling.',
    color: 'from-amber-500/10 to-orange-500/10',
    iconColor: 'text-amber-600',
  },
  {
    href: '/explore/hidden-gems',
    icon: Gem,
    title: 'Hidden Gems',
    description: 'Discover off-the-beaten-path cultural treasures that most travelers never find.',
    color: 'from-emerald-500/10 to-teal-500/10',
    iconColor: 'text-emerald-600',
  },
  {
    href: '/explore/food-trail',
    icon: UtensilsCrossed,
    title: 'Food Trail',
    description: 'Follow culinary journeys connecting food with culture, history, and local traditions.',
    color: 'from-rose-500/10 to-pink-500/10',
    iconColor: 'text-rose-600',
  },
  {
    href: '/explore/cultural-etiquette',
    icon: Handshake,
    title: 'Cultural Etiquette',
    description: 'Learn the do\'s and don\'ts of any culture — greetings, dining, business, and social norms.',
    color: 'from-sky-500/10 to-indigo-500/10',
    iconColor: 'text-sky-600',
  },
  {
    href: '/explore/map',
    icon: Globe,
    title: 'Cultural Map Explorer',
    description: 'Visualize destinations, hidden gems, food spots, and heritage sites on an interactive map.',
    color: 'from-cyan-500/10 to-blue-500/10',
    iconColor: 'text-cyan-600',
  },
];

export default function ExplorePage() {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <motion.p
            custom={0}
            variants={fadeUp}
            className="text-sm font-semibold uppercase tracking-widest text-primary"
          >
            AI-Powered Tools
          </motion.p>
          <motion.h1
            custom={1}
            variants={fadeUp}
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Explore Cultures Your Way
          </motion.h1>
          <motion.p
            custom={2}
            variants={fadeUp}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            Listen to a local story, estimate your costs or identify a landmark.
          </motion.p>
        </motion.div>
        <TravelTools />

        <motion.div
          initial="hidden"
          animate="visible"
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, index) => (
            <motion.div key={feature.href} custom={index + 3} variants={fadeUp}>
              <Link
                href={feature.href}
                className="group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color}`}>
                  <feature.icon className={`h-6 w-6 ${feature.iconColor}`} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
                <span className="mt-4 inline-flex items-center text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Get Started →
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
