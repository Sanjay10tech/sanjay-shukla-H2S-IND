'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { toast } from 'sonner';
import { AuthShell } from '@/components/auth/auth-shell';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/auth-provider';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);
  const { updatePassword } = useAuth();
  const router = useRouter();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Use at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Those passwords do not match.');
      return;
    }
    setLoading(true);
    const result = await updatePassword(password);
    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    setComplete(true);
    toast.success('Password updated');
  }

  return (
    <AuthShell mode="login">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        {complete ? (
          <div className="py-8 text-center">
            <span className="eyebrow">All set</span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight">Password updated.</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Your new password is ready. Sign in to continue.
            </p>
            <Button
              onClick={() => router.push('/dashboard')}
              className="mt-7 h-12 w-full rounded-full"
            >
              Continue to your journeys <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        ) : (
          <>
            <span className="eyebrow">Account recovery</span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-[-.05em]">
              Choose a new password.
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Use at least 6 characters. You’ll need the secure link sent to your email.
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
                htmlFor="new-password"
                className="block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/70"
              >
                New password
                <div className="relative mt-2">
                  <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/65" />
                  <input
                    id="new-password"
                    type={show ? 'text' : 'password'}
                    autoComplete="new-password"
                    minLength={6}
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="h-12 w-full pl-11 pr-12 text-sm"
                  />
                  <button
                    type="button"
                    aria-label={show ? 'Hide password' : 'Show password'}
                    onClick={() => setShow((value) => !value)}
                    className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted"
                  >
                    {show ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </label>
              <label
                htmlFor="confirm-password"
                className="block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/70"
              >
                Confirm password
                <input
                  id="confirm-password"
                  type={show ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                  className="mt-2 h-12 w-full px-4 text-sm"
                />
              </label>
              <Button disabled={loading} className="h-12 w-full rounded-full font-extrabold">
                {loading ? 'Saving…' : 'Update password'}{' '}
                {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </form>
            <Link href="/auth/login" className="mt-6 inline-block text-sm font-bold text-primary">
              Back to sign in
            </Link>
          </>
        )}
      </motion.div>
    </AuthShell>
  );
}
