'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { toast } from 'sonner';
import { AuthShell } from '@/components/auth/auth-shell';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/auth-provider';

export default function SignUpPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { signUpWithEmail, signInWithGoogle } = useAuth();
  const strength = [
    password.length >= 8,
    /[A-Z]/.test(password) && /[a-z]/.test(password),
    /\d/.test(password) || /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Use at least 6 characters for your password.');
      return;
    }
    setIsLoading(true);
    try {
      const result = await signUpWithEmail(email.trim(), password, fullName.trim());
      if (result.error) {
        setError(result.error);
        toast.error('Account not created', { description: result.error });
        return;
      }
      setSuccess(true);
      toast.success('Account created. Check your email to verify it.');
    } catch (cause) {
      const message =
        cause instanceof Error ? cause.message : 'Account creation failed. Please try again.';
      setError(message);
      toast.error('Account not created', { description: message });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthShell mode="signup">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        {success ? (
          <div className="py-8 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#e8f0eb] text-primary">
              <Check size={25} />
            </span>
            <span className="eyebrow mt-6">One last step</span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-[-.05em]">Check your inbox.</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              We sent a confirmation link to <strong className="text-foreground">{email}</strong>.
              Follow it to verify your address and finish setting up your account.
            </p>
            <Link href="/auth/login">
              <Button className="mt-7 h-12 w-full rounded-full font-extrabold">
                Back to sign in <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-7">
              <span className="eyebrow">Join the journey</span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-[-.055em]">
                Create your account.
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Save the places and stories you want to carry with you.
              </p>
            </div>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="mb-4 rounded-2xl border border-destructive/15 bg-destructive/5 px-4 py-3 text-sm text-destructive"
              >
                {error}
              </motion.div>
            )}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <label
                htmlFor="fullName"
                className="block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/70"
              >
                Your name
                <div className="relative mt-2">
                  <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/65" />
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="How should we greet you?"
                    required
                    className="h-12 w-full pl-11 text-sm font-medium"
                  />
                </div>
              </label>
              <label
                htmlFor="signup-email"
                className="block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/70"
              >
                Email address
                <div className="relative mt-2">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/65" />
                  <input
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    required
                    className="h-12 w-full pl-11 text-sm font-medium"
                  />
                </div>
              </label>
              <label
                htmlFor="signup-password"
                className="block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/70"
              >
                Password
                <div className="relative mt-2">
                  <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/65" />
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="At least 6 characters"
                    required
                    minLength={6}
                    className="h-12 w-full pl-11 pr-12 text-sm font-medium"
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
              <div
                className="flex items-center gap-1.5"
                aria-label={`Password strength ${strength} of 3`}
              >
                <div className="flex flex-1 gap-1">
                  {[1, 2, 3].map((item) => (
                    <span
                      key={item}
                      className={`h-1 flex-1 rounded-full transition-colors ${strength >= item ? 'bg-primary' : 'bg-muted'}`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-[10px] font-bold text-muted-foreground">
                  {password
                    ? ['Keep going', 'Fair', 'Good', 'Strong'][strength]
                    : 'Password strength'}
                </span>
              </div>
              <Button
                type="submit"
                disabled={isLoading}
                className="mt-2 h-12 w-full rounded-full font-extrabold"
              >
                {isLoading ? 'Creating account…' : 'Create account'}{' '}
                {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </form>
            <div className="my-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-[10px] font-bold uppercase tracking-[.15em] text-muted-foreground">
                or
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>
            <Button
              type="button"
              variant="outline"
              className="h-12 w-full rounded-full border-border font-bold"
              onClick={() => void signInWithGoogle()}
            >
              <span className="mr-2 text-base font-black text-[#4285f4]">G</span>Continue with
              Google
            </Button>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link href="/auth/login" className="font-extrabold text-primary hover:underline">
                Sign in
              </Link>
            </p>
            <p className="mt-5 text-center text-[11px] leading-5 text-muted-foreground">
              By creating an account, you agree to use CultureLens respectfully and thoughtfully.
            </p>
          </>
        )}
      </motion.div>
    </AuthShell>
  );
}
