import Link from 'next/link';
import { ArrowUpRight, Compass } from 'lucide-react';
import { Container } from '@/components/ui/container';

const groups = [
  {
    title: 'Discover',
    links: [
      { href: '/explore', label: 'Explore India' },
      { href: '/explore/map', label: 'Cultural map' },
      { href: '/explore/hidden-gems', label: 'Hidden gems' },
      { href: '/explore/local-artisans', label: 'Local artisans' },
      { href: '/explore/food-trail', label: 'Food trails' },
    ],
  },
  {
    title: 'Plan well',
    links: [
      { href: '/explore/trip-planner', label: 'AI trip planner' },
      { href: '/explore/heritage-story', label: 'Heritage stories' },
      { href: '/explore/cultural-etiquette', label: 'Local etiquette' },
      { href: '/dashboard', label: 'My journeys' },
    ],
  },
  {
    title: 'CultureLens',
    links: [
      { href: '/about', label: 'Our approach' },
      { href: '/contact', label: 'Contact' },
      { href: '/auth/login', label: 'Sign in' },
    ],
  },
  {
    title: 'Good to know',
    links: [
      { href: '/privacy', label: 'Privacy' },
      { href: '/terms', label: 'Terms of use' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-10 bg-[#071a17] text-white">
      <Container className="max-w-[1320px] py-14 sm:py-16">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.4fr_2fr] md:gap-16">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-[#e1bd72]">
                <Compass size={20} />
              </span>
              <span>
                <span className="block text-base font-extrabold tracking-tight">
                  CultureLens AI
                </span>
                <span className="mt-0.5 block text-[10px] font-bold tracking-[.18em] text-white/50">
                  TRAVEL, WITH CONTEXT
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
              Go beyond the landmark. Meet the living stories, people and traditions that make a
              place unforgettable.
            </p>
            <Link
              href="/explore"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#e1bd72] hover:text-white"
            >
              Find your next story <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-xs font-extrabold uppercase tracking-[.15em] text-white/45">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        className="text-sm text-white/75 transition-colors hover:text-[#e1bd72]"
                        href={link.href}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} CultureLens AI. Made for curious travelers.</span>
          <span>Thoughtful travel starts with understanding.</span>
        </div>
      </Container>
    </footer>
  );
}
