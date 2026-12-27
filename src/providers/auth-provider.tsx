'use client';

import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import type { User, Session } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  isConfigured: boolean;
  signInWithEmail: (email: string, password: string) => Promise<{ error: string | null }>;
  signUpWithEmail: (
    email: string,
    password: string,
    fullName: string
  ) => Promise<{ error: string | null }>;
  signInWithGoogle: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<{ error: string | null }>;
  updatePassword: (password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return !!(url && key && url !== 'your_supabase_project_url');
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const configured = useMemo(() => isSupabaseConfigured(), []);

  useEffect(() => {
    if (!configured) {
      setIsLoading(false);
      return;
    }

    let subscription: { unsubscribe: () => void } | null = null;

    const init = async () => {
      try {
        // Dynamic import to avoid issues during build
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();

        const {
          data: { session },
        } = await supabase.auth.getSession();
        setSession(session);
        setUser(session?.user ?? null);

        const {
          data: { subscription: sub },
        } = supabase.auth.onAuthStateChange((_event, session) => {
          setSession(session);
          setUser(session?.user ?? null);
          setIsLoading(false);
        });
        subscription = sub;
      } catch {
        // Supabase not configured
      } finally {
        setIsLoading(false);
      }
    };

    init();

    return () => {
      subscription?.unsubscribe();
    };
  }, [configured]);

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      if (!configured) return { error: 'Supabase is not configured' };
      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        return { error: error?.message ?? null };
      } catch (err) {
        return { error: err instanceof Error ? err.message : 'Sign in failed' };
      }
    },
    [configured]
  );

  const signUpWithEmail = useCallback(
    async (email: string, password: string, fullName: string) => {
      if (!configured) return { error: 'Supabase is not configured' };
      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        return { error: error?.message ?? null };
      } catch (err) {
        return { error: err instanceof Error ? err.message : 'Sign up failed' };
      }
    },
    [configured]
  );

  const signInWithGoogle = useCallback(async () => {
    if (!configured) return;
    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
    } catch {
      // Silently fail
    }
  }, [configured]);

  const sendPasswordReset = useCallback(
    async (email: string) => {
      if (!configured) return { error: 'Supabase is not configured' };
      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`,
        });
        return { error: error?.message ?? null };
      } catch (err) {
        return { error: err instanceof Error ? err.message : 'Could not send reset email' };
      }
    },
    [configured]
  );

  const updatePassword = useCallback(
    async (password: string) => {
      if (!configured) return { error: 'Supabase is not configured' };
      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();
        const { error } = await supabase.auth.updateUser({ password });
        return { error: error?.message ?? null };
      } catch (err) {
        return { error: err instanceof Error ? err.message : 'Could not update password' };
      }
    },
    [configured]
  );

  const signOut = useCallback(async () => {
    if (!configured) return;
    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {
      // Silently fail
    }
  }, [configured]);

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        isLoading,
        isConfigured: configured,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        sendPasswordReset,
        updatePassword,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
