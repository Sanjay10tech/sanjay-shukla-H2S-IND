'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, LoaderCircle, UserRound } from 'lucide-react';
import { toast } from 'sonner';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/auth-provider';

export default function ProfilePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [cultures, setCultures] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isLoading && !user) router.replace('/auth/login');
  }, [isLoading, user, router]);
  useEffect(() => {
    if (!user) return;
    let active = true;
    fetch('/api/user/profile')
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || 'Could not load your profile.');
        if (active) {
          setName(body.data.full_name || user.user_metadata?.full_name || '');
          setBio(body.data.bio || '');
          setCultures((body.data.favorite_cultures || []).join(', '));
        }
      })
      .catch((cause) => {
        if (active)
          setError(cause instanceof Error ? cause.message : 'Could not load your profile.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const response = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: name.trim(),
          bio: bio.trim(),
          favorite_cultures: cultures
            .split(',')
            .map((value) => value.trim())
            .filter(Boolean),
        }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || 'Could not save your profile.');
      toast.success('Profile updated');
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : 'Could not save your profile.';
      setError(message);
      toast.error(message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="page-wrap">
      <Container className="max-w-3xl">
        <button
          onClick={() => router.push('/dashboard')}
          className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-primary"
        >
          <ArrowLeft size={15} /> Back to journeys
        </button>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface-panel rounded-[26px] p-6 sm:p-9"
        >
          <span className="eyebrow">Your details</span>
          <div className="mt-4 flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-[20px] bg-[#e8f0eb] text-primary">
              <UserRound size={23} />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">Your profile</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Edit the details attached to your CultureLens account.
              </p>
            </div>
          </div>
          {loading ? (
            <div
              className="mt-8 h-44 animate-pulse rounded-2xl bg-muted"
              role="status"
              aria-label="Loading profile"
            />
          ) : (
            <form onSubmit={save} className="mt-8 space-y-5">
              <p className="text-sm text-muted-foreground">{user?.email}</p>
              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-destructive/5 p-3 text-sm text-destructive"
                >
                  {error}
                </p>
              )}
              <label className="block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/70">
                Full name
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={120}
                  className="mt-2 h-12 w-full px-4 text-sm normal-case tracking-normal"
                />
              </label>
              <label className="block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/70">
                A little about you
                <textarea
                  value={bio}
                  onChange={(event) => setBio(event.target.value)}
                  rows={4}
                  maxLength={500}
                  placeholder="What do you love discovering?"
                  className="mt-2 w-full resize-y p-4 text-sm normal-case tracking-normal"
                />
              </label>
              <label className="block text-xs font-extrabold uppercase tracking-[.1em] text-foreground/70">
                Cultures you’re curious about
                <input
                  value={cultures}
                  onChange={(event) => setCultures(event.target.value)}
                  placeholder="Separate with commas"
                  className="mt-2 h-12 w-full px-4 text-sm normal-case tracking-normal"
                />
                <span className="mt-1 block text-[11px] font-medium normal-case tracking-normal text-muted-foreground">
                  Separate interests with commas.
                </span>
              </label>
              <Button disabled={saving} className="h-11 rounded-full px-5 font-bold">
                {saving ? (
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Check className="mr-2 h-4 w-4" />
                )}
                {saving ? 'Saving…' : 'Save profile'}
              </Button>
            </form>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
