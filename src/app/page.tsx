'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  Search,
  Globe,
  Sparkles,
  BookOpen,
  Zap,
  Shield,
  Users,
  ArrowRight,
  CheckCircle2,
  Languages,
  Brain,
  Compass,
} from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { SearchSuggestions } from '@/components/ui/search-suggestions';

// --- Animation Variants ---
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

// --- Data ---
const features = [
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    description:
      'Deep learning models trained on millions of cultural data points deliver nuanced, accurate insights in seconds.',
  },
  {
    icon: Languages,
    title: 'Multi-Language Support',
    description:
      'Explore cultural content in 50+ languages with real-time translation and contextual interpretation.',
  },
  {
    icon: Compass,
    title: 'Interactive Exploration',
    description:
      'Navigate cultures through immersive maps, timelines, and relationship graphs powered by AI.',
  },
  {
    icon: Globe,
    title: 'Global Coverage',
    description:
      'Comprehensive database covering 195 countries, 7000+ ethnic groups, and thousands of traditions.',
  },
  {
    icon: Sparkles,
    title: 'Smart Recommendations',
    description:
      'Personalized suggestions based on your interests help you discover connections between cultures.',
  },
  {
    icon: BookOpen,
    title: 'Academic-Grade Sources',
    description:
      'Every insight is backed by peer-reviewed research, primary sources, and expert verification.',
  },
];

const whyChooseUs = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Get cultural insights in under 2 seconds with our optimized AI pipeline.',
  },
  {
    icon: Shield,
    title: 'Culturally Respectful',
    description: 'Built with sensitivity — reviewed by cultural experts from around the world.',
  },
  {
    icon: Users,
    title: 'Trusted by 10K+ Users',
    description: 'Researchers, educators, and travelers rely on CultureLens AI daily.',
  },
];

const stats = [
  { value: '195+', label: 'Countries Covered' },
  { value: '50+', label: 'Languages' },
  { value: '10K+', label: 'Active Users' },
  { value: '99.7%', label: 'Accuracy Rate' },
];

// --- Component ---
export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter();

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setShowSuggestions(false);
    router.push(`/explore/cultural-dna?q=${encodeURIComponent(query)}`);
  }, [router]);

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pt-32">
        {/* Background gradients */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/6 blur-[120px]" />
          <div className="absolute -right-20 top-1/3 h-[300px] w-[300px] rounded-full bg-primary/4 blur-[80px]" />
          <div className="absolute -left-20 bottom-0 h-[200px] w-[400px] rounded-full bg-primary/3 blur-[100px]" />
        </div>

        <Container>
          <motion.div
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-4xl text-center"
          >
            {/* Badge */}
            <motion.div custom={0} variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered Cultural Intelligence</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              className="text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-7xl"
            >
              Decode Any Culture{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Instantly
                </span>
                <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-gradient-to-r from-primary to-primary/40" />
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              custom={2}
              variants={fadeUp}
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
            >
              From ancient traditions to modern customs — understand any culture in depth
              with context-aware AI that respects nuance and complexity.
            </motion.p>

            {/* Search Form */}
            <motion.div custom={3} variants={fadeUp} className="relative mx-auto mt-10 max-w-2xl">
              <form
                onSubmit={(e) => { e.preventDefault(); if (searchQuery.trim()) handleSearch(searchQuery); }}
                className="relative flex items-center overflow-hidden rounded-2xl border border-border/60 bg-card shadow-xl shadow-primary/5 transition-shadow focus-within:shadow-2xl focus-within:shadow-primary/10"
                role="search"
                aria-label="Search cultures"
              >
                <div className="pointer-events-none absolute left-4 text-muted-foreground">
                  <Search className="h-5 w-5" aria-hidden="true" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder="Search any culture, tradition, or custom..."
                  className="h-14 w-full bg-transparent pl-12 pr-4 text-base text-foreground placeholder:text-muted-foreground/60 focus:outline-none sm:h-16 sm:text-lg"
                  aria-label="Search cultures"
                  aria-autocomplete="list"
                  aria-expanded={showSuggestions}
                  autoComplete="off"
                />
                <div className="pr-2">
                  <Button type="submit" size="lg" className="rounded-xl px-6 font-semibold">
                    Explore
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </form>
              <SearchSuggestions
                query={searchQuery}
                onSelect={handleSearch}
                isVisible={showSuggestions}
                onClose={() => setShowSuggestions(false)}
              />
              <p className="mt-3 text-sm text-muted-foreground/70">
                Try: &quot;Japanese tea ceremony&quot;, &quot;Diwali traditions&quot;, &quot;Nordic mythology&quot;
              </p>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              custom={4}
              variants={fadeUp}
              className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-foreground sm:text-3xl">{stat.value}</div>
                  <div className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="relative border-t border-border/40 bg-muted/20 py-20 sm:py-28">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="text-center"
          >
            <motion.p
              custom={0}
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-widest text-primary"
            >
              Features
            </motion.p>
            <motion.h2
              custom={1}
              variants={fadeUp}
              className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Everything You Need to{' '}
              <span className="text-primary">Explore Cultures</span>
            </motion.h2>
            <motion.p
              custom={2}
              variants={fadeUp}
              className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
            >
              Powerful tools backed by cutting-edge AI, designed for researchers, travelers,
              students, and the culturally curious.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={scaleIn}
                className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
                <div className="absolute -bottom-2 -right-2 h-24 w-24 rounded-full bg-primary/3 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* ===== WHY CHOOSE US SECTION ===== */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Left — Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
            >
              <motion.p
                custom={0}
                variants={fadeUp}
                className="text-sm font-semibold uppercase tracking-widest text-primary"
              >
                Why Choose Us
              </motion.p>
              <motion.h2
                custom={1}
                variants={fadeUp}
                className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                Built for Depth,{' '}
                <span className="text-primary">Designed for Speed</span>
              </motion.h2>
              <motion.p
                custom={2}
                variants={fadeUp}
                className="mt-4 text-lg leading-relaxed text-muted-foreground"
              >
                We combine the rigor of academic research with the speed of modern AI
                to give you cultural understanding that&apos;s both trustworthy and instant.
              </motion.p>

              <motion.div custom={3} variants={fadeUp} className="mt-8 space-y-5">
                {whyChooseUs.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="mt-0.5 text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — Visual Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              custom={0}
              variants={scaleIn}
              className="relative"
            >
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-primary/5 via-card to-primary/5 p-8 sm:p-10">
                <div className="space-y-6">
                  {/* Simulated AI Response Card */}
                  <div className="rounded-2xl border border-border/40 bg-background p-5 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                        <Brain className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">CultureLens AI</p>
                        <p className="text-xs text-muted-foreground">Analyzing culture...</p>
                      </div>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="h-3 w-full rounded-full bg-muted" />
                      <div className="h-3 w-4/5 rounded-full bg-muted" />
                      <div className="h-3 w-3/5 rounded-full bg-muted" />
                    </div>
                  </div>

                  {/* Confidence badges */}
                  <div className="flex flex-wrap gap-2">
                    {['Historical Context', 'Social Norms', 'Traditions', 'Cuisine'].map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Accuracy Score</span>
                      <span className="font-semibold text-foreground">99.7%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[99.7%] rounded-full bg-gradient-to-r from-primary to-primary/80" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative glow */}
              <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-primary/8 blur-2xl" />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="border-t border-border/40 bg-muted/20 py-20 sm:py-28">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="mx-auto max-w-3xl text-center"
          >
            <motion.h2
              custom={0}
              variants={fadeUp}
              className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Ready to Explore the{' '}
              <span className="text-primary">World&apos;s Cultures?</span>
            </motion.h2>
            <motion.p
              custom={1}
              variants={fadeUp}
              className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground"
            >
              Join thousands of researchers, educators, and curious minds who use CultureLens AI every day.
            </motion.p>
            <motion.div
              custom={2}
              variants={fadeUp}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button size="lg" className="w-full rounded-xl px-8 font-semibold sm:w-auto">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="w-full rounded-xl px-8 font-semibold sm:w-auto">
                View Documentation
              </Button>
            </motion.div>
            <motion.p custom={3} variants={fadeUp} className="mt-4 text-xs text-muted-foreground">
              No credit card required • Free tier available
            </motion.p>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
