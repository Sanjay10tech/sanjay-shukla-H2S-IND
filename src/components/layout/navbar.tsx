'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Compass, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { useAuth } from '@/providers/auth-provider';

const links = [
  { href: '/explore', label: 'Discover' },
  { href: '/explore/map', label: 'Cultural map' },
  { href: '/explore/hidden-gems', label: 'Hidden gems' },
  { href: '/explore/local-artisans', label: 'Local artisans' },
  { href: '/about', label: 'Our approach' },
];

function Brand() {
  return (
    <Link href="/" aria-label="CultureLens AI home" className="group flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-white shadow-[0_7px_18px_rgb(6_78_59_/_20%)] transition-transform duration-300 group-hover:rotate-[-8deg]">
        <Compass className="h-[19px] w-[19px]" strokeWidth={1.8} />
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-extrabold tracking-[-.055em] text-foreground">
          CultureLens
        </span>
        <span className="block text-[10px] font-bold tracking-[.2em] text-primary">
          TRAVEL, WITH CONTEXT
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isLoading } = useAuth();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <Container className="max-w-[1420px]">
        <nav
          aria-label="Main navigation"
          className="relative flex h-[68px] items-center justify-between rounded-[22px] border border-white/70 bg-[#fffefa]/90 px-4 shadow-[0_10px_34px_rgb(7_26_23_/_8%)] backdrop-blur-xl sm:px-6"
        >
          <Brand />
          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors hover:text-primary ${active ? 'text-primary' : 'text-foreground/65'}`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-4 -bottom-[1px] h-[2px] rounded-full bg-[#d4a853]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
          <div className="hidden items-center gap-2 lg:flex">
            {isLoading ? (
              <span aria-hidden="true" className="h-9 w-24 animate-pulse rounded-full bg-muted" />
            ) : user ? (
              <Link
                href="/dashboard"
                className="rounded-full px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted"
              >
                My journeys
              </Link>
            ) : (
              <Link
                href="/auth/login"
                className="rounded-full px-4 py-2 text-sm font-semibold text-foreground/75 transition-colors hover:text-primary"
              >
                Sign in
              </Link>
            )}
            <Link href="/explore/trip-planner">
              <Button className="h-11 rounded-full px-5 text-[13px] font-bold shadow-[0_5px_16px_rgb(6_78_59_/_16%)]">
                Plan a journey <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <button
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-foreground transition-colors hover:bg-muted lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden lg:hidden"
            >
              <div className="mt-2 rounded-[22px] border border-border/80 bg-[#fffefa] p-3 shadow-lg">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-semibold text-foreground/75 hover:bg-muted hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border p-2 pt-3">
                  {!user && (
                    <Link
                      href="/auth/login"
                      onClick={() => setOpen(false)}
                      className="flex h-11 items-center justify-center rounded-full border border-border text-sm font-semibold"
                    >
                      Sign in
                    </Link>
                  )}
                  <Link
                    href={user ? '/dashboard' : '/explore/trip-planner'}
                    onClick={() => setOpen(false)}
                    className="col-span-1"
                  >
                    <Button className="h-11 w-full rounded-full">
                      {user ? 'My journeys' : 'Plan a journey'}
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
