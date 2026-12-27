import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Bug, MessageCircle, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact CultureLens AI',
  description: 'Share feedback and ideas with the CultureLens AI project.',
};

export default function ContactPage() {
  return (
    <section className="page-wrap">
      <Container className="max-w-[1120px]">
        <div className="grid overflow-hidden rounded-[28px] border border-primary/10 bg-white shadow-[0_20px_65px_rgb(7_26_23_/_7%)] lg:grid-cols-[1.05fr_.95fr]">
          <div className="bg-[#0b2b23] px-6 py-10 text-white sm:px-10 sm:py-14">
            <span className="eyebrow !text-[#e6c175]">We’re listening</span>
            <h1 className="section-title mt-4 text-4xl font-semibold sm:text-5xl">
              Good journeys begin with a good{' '}
              <span className="font-display font-normal italic text-[#e6c175]">conversation.</span>
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/65">
              Have feedback, found an issue or want to share an idea? The project’s GitHub issue
              tracker is the working contact channel for this build.
            </p>
            <Link
              href={`${siteConfig.links.github}/issues/new`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="mt-7 h-12 rounded-full bg-[#e6c175] px-5 font-extrabold text-[#0b2b23] hover:bg-white">
                Open a GitHub issue <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
            <article className="rounded-[20px] border border-primary/10 bg-[#fafaf8] p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e8f0eb] text-primary">
                <MessageCircle size={18} />
              </span>
              <h2 className="mt-4 font-extrabold">Share product feedback</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Tell us what felt useful, confusing or missing from your experience.
              </p>
            </article>
            <article className="rounded-[20px] border border-primary/10 bg-[#fafaf8] p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f4eee1] text-[#8a692c]">
                <Bug size={18} />
              </span>
              <h2 className="mt-4 font-extrabold">Report a bug</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Include the route and steps to reproduce so it can be investigated.
              </p>
            </article>
            <p className="flex items-center gap-2 px-1 text-xs text-muted-foreground">
              <Sparkles size={13} className="text-[#a98847]" /> No support form is simulated or
              stored by this page.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
