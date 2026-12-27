import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Compass, HeartHandshake, Landmark, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'About CultureLens AI',
  description: 'Learn about CultureLens AI and our thoughtful approach to cultural travel.',
};

const principles = [
  {
    icon: Landmark,
    title: 'Context over checklists',
    text: 'A place is more than its landmarks. We connect architecture, food and living traditions to the people and histories around them.',
  },
  {
    icon: HeartHandshake,
    title: 'Curiosity with care',
    text: 'Cultural discovery is strongest when it begins with respect, humility and a willingness to learn from local voices.',
  },
  {
    icon: Sparkles,
    title: 'AI as a helpful guide',
    text: 'Our AI tools make it easier to explore ideas and plan. Generated details should always be checked against trusted local sources.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#edf1e9] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-24 h-80 w-80 rounded-full border border-primary/10"
        />
        <Container className="relative max-w-[1120px]">
          <span className="eyebrow">Our point of view</span>
          <h1 className="section-title mt-4 max-w-4xl text-4xl font-semibold sm:text-6xl">
            Travel gets richer when you{' '}
            <span className="font-display font-normal italic text-primary">understand more.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
            CultureLens AI helps curious travelers discover the stories, traditions and everyday
            details behind the places they visit.
          </p>
        </Container>
      </section>
      <section className="page-wrap">
        <Container className="max-w-[1120px]">
          <div className="grid gap-4 md:grid-cols-3">
            {principles.map(({ icon: Icon, ...principle }) => (
              <article key={principle.title} className="surface-panel rounded-[22px] p-6 sm:p-7">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#e8f0eb] text-primary">
                  <Icon size={20} />
                </span>
                <h2 className="mt-6 text-lg font-extrabold tracking-tight">{principle.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{principle.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-[26px] bg-[#0b2b23] p-7 text-white sm:p-10">
            <div className="flex items-center gap-3 text-[#e6c175]">
              <Compass size={19} />
              <span className="text-xs font-extrabold uppercase tracking-[.16em]">
                Designed for the curious
              </span>
            </div>
            <h2 className="mt-4 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
              Start with a destination. Leave with a deeper connection.
            </h2>
            <Link href="/explore">
              <Button className="mt-6 h-11 rounded-full bg-[#e6c175] px-5 font-bold text-[#0b2b23] hover:bg-white">
                Explore CultureLens <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
