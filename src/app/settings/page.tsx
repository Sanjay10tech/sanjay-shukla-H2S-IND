'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowUpRight, KeyRound, LogOut, ShieldCheck, UserRound } from 'lucide-react';
import { toast } from 'sonner';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/auth-provider';

export default function SettingsPage() {
  const { user, isLoading, signOut, sendPasswordReset } = useAuth();
  const router = useRouter();
  const [sending, setSending] = useState(false);
  useEffect(() => {
    if (!isLoading && !user) router.replace('/auth/login');
  }, [isLoading, user, router]);
  async function resetPassword() {
    if (!user?.email) return;
    setSending(true);
    const result = await sendPasswordReset(user.email);
    setSending(false);
    if (result.error) toast.error(result.error);
    else toast.success('Password reset link sent to your email');
  }
  return (
    <section className="page-wrap">
      <Container className="max-w-3xl">
        <span className="eyebrow">Account controls</span>
        <h1 className="section-title mt-4 text-4xl font-semibold sm:text-5xl">Settings</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Manage your account details and sign-in security.
        </p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 space-y-3"
        >
          <Link
            href="/profile"
            className="flex items-center gap-4 rounded-[20px] border border-primary/10 bg-white p-5 transition hover:border-primary/25 hover:shadow-md"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e8f0eb] text-primary">
              <UserRound size={19} />
            </span>
            <span className="min-w-0 flex-1">
              <strong className="block text-sm">Profile details</strong>
              <span className="mt-1 block truncate text-xs text-muted-foreground">
                {user?.email || 'Manage your name and cultural interests'}
              </span>
            </span>
            <ArrowUpRight size={16} className="text-primary" />
          </Link>
          <div className="flex flex-col gap-4 rounded-[20px] border border-primary/10 bg-white p-5 sm:flex-row sm:items-center">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#f4eee1] text-[#806329]">
              <ShieldCheck size={19} />
            </span>
            <div className="flex-1">
              <strong className="block text-sm">Password and sign-in</strong>
              <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                Send a secure password reset link to your account email.
              </span>
            </div>
            <Button
              variant="outline"
              disabled={sending || !user?.email}
              onClick={() => void resetPassword()}
              className="h-10 shrink-0 rounded-full px-4 text-xs font-bold"
            >
              <KeyRound size={14} className="mr-2" />
              {sending ? 'Sending…' : 'Reset password'}
            </Button>
          </div>
          <div className="flex flex-col gap-4 rounded-[20px] border border-primary/10 bg-white p-5 sm:flex-row sm:items-center">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-muted text-foreground/70">
              <LogOut size={19} />
            </span>
            <div className="flex-1">
              <strong className="block text-sm">Sign out</strong>
              <span className="mt-1 block text-xs text-muted-foreground">
                End this session on this device.
              </span>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                void signOut();
                router.push('/');
              }}
              className="h-10 shrink-0 rounded-full px-4 text-xs font-bold"
            >
              Sign out
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
