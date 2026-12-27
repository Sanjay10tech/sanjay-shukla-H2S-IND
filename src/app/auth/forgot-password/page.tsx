'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MailCheck } from 'lucide-react';
import { toast } from 'sonner';
import { AuthShell } from '@/components/auth/auth-shell';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/auth-provider';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { sendPasswordReset } = useAuth();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    const result = await sendPasswordReset(email.trim());
    setLoading(false);
    if (result.error) {
      setError(result.error);
      toast.error('Could not send reset email');
      return;
    }
    setSent(true);
    toast.success('Password reset email sent');
  }

  return (
    <AuthShell mode="login">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        {sent ? (
          <div className="py-7 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#e8f0eb] text-primary">
              <MailCheck size={24} />
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight">Check your inbox.</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              If an account exists for <strong className="text-foreground">{email}</strong>,
              Supabase has sent a password reset link.
            </p>
            <Link href="/auth/login">
              <Button className="mt-7 h-12 w-full rounded-full">Return to sign in</Button>
            </Link>
          </div>
        ) : (
          <>
            <span className="eyebrow">Account recovery</span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-[-.05em]">Reset your password.</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Enter the email attached to your account and we’ll send a secure reset link.
            </p>
            {error && (
              <p
                role="alert"
                className="mt-5 rounded-xl bg-destructive/5 p-3 text-sm text-destructive"
              >
                {error}
              </p>
            )}
            <form onSubmit={submit} className="mt-6 space-y-4">
              <label
                htmlFor="reset-email"
                className="block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/70"
              >
                Email address
                <input
                  id="reset-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 h-12 w-full px-4 text-sm"
                />
              </label>
              <Button disabled={loading} className="h-12 w-full rounded-full font-extrabold">
                {loading ? 'Sending…' : 'Send reset link'}{' '}
                {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </form>
            <Link
              href="/auth/login"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary"
            >
              <ArrowLeft size={15} /> Back to sign in
            </Link>
          </>
        )}
      </motion.div>
    </AuthShell>
  );
}
