'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { AuthShell } from '@/components/auth/auth-shell';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/auth-provider';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signInWithEmail, signInWithGoogle } = useAuth();
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const result = await signInWithEmail(email.trim(), password);
      if (result.error) {
        setError(result.error);
        toast.error('Sign in failed', { description: result.error });
        return;
      }
      toast.success('Welcome back');
      router.push('/dashboard');
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : 'Sign in failed. Please try again.';
      setError(message);
      toast.error('Sign in failed', { description: message });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthShell mode="login">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="mb-8">
          <span className="eyebrow">Your next journey</span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-[-.055em]">Welcome back.</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Sign in to pick up where your curiosity left off.
          </p>
        </div>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            role="alert"
            className="mb-5 rounded-2xl border border-destructive/15 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            {error}
          </motion.div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <label
            htmlFor="email"
            className="block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/70"
          >
            Email address
            <div className="relative mt-2">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/65" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
                className="h-12 w-full rounded-[14px] pl-11 pr-4 text-sm font-medium"
              />
            </div>
          </label>
          <label
            htmlFor="password"
            className="block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/70"
          >
            Password
            <div className="relative mt-2">
              <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/65" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Your password"
                required
                className="h-12 w-full rounded-[14px] pl-11 pr-12 text-sm font-medium"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-primary"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>
          <div className="flex justify-end">
            <Link
              href="/auth/forgot-password"
              className="text-xs font-extrabold text-primary hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <Button
            type="submit"
            disabled={isLoading}
            className="h-12 w-full rounded-full font-extrabold"
          >
            {isLoading ? 'Signing in…' : 'Sign in'}{' '}
            {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        </form>
        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="text-[10px] font-bold uppercase tracking-[.15em] text-muted-foreground">
            or continue with
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <Button
          type="button"
          variant="outline"
          className="h-12 w-full rounded-full border-border font-bold"
          onClick={() => void signInWithGoogle()}
        >
          <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.79.43 3.46 1.18 4.93z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
            />
          </svg>
          Continue with Google
        </Button>
        <p className="mt-7 text-center text-sm text-muted-foreground">
          New to CultureLens?{' '}
          <Link href="/auth/signup" className="font-extrabold text-primary hover:underline">
            Create an account
          </Link>
        </p>
        <p className="mt-7 flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
          <Sparkles size={13} className="text-[#b89653]" /> Built for travelers who want to
          understand more.
        </p>
      </motion.div>
    </AuthShell>
  );
}
