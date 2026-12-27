'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { toast } from 'sonner';
import {
  User,
  Map,
  Heart,
  Clock,
  Trash2,
  Loader2,
  ExternalLink,
  Dna,
  TrendingUp,
  Globe,
  Sparkles,
  MapPin,
  CalendarDays,
  ArrowRight,
  Eye,
  LogOut,
} from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { StatSkeleton, CardSkeleton, ListItemSkeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/providers/auth-provider';
import type { Database } from '@/types/database';

type SavedTrip = Database['public']['Tables']['saved_trips']['Row'];
type Favorite = Database['public']['Tables']['favorites']['Row'];
type TripHistory = Database['public']['Tables']['trip_history']['Row'];

type Tab = 'overview' | 'saved' | 'favorites' | 'history' | 'dna';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function DashboardPage() {
  const { user, isLoading: authLoading, signOut } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [history, setHistory] = useState<TripHistory[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Fetch ALL data upfront for statistics
  useEffect(() => {
    if (!user) return;
    const fetchAll = async () => {
      setIsLoadingData(true);
      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();

        const [tripsRes, favsRes, histRes] = await Promise.all([
          supabase.from('saved_trips').select('*').order('created_at', { ascending: false }),
          supabase.from('favorites').select('*').order('created_at', { ascending: false }),
          supabase.from('trip_history').select('*').order('created_at', { ascending: false }).limit(50),
        ]);

        setSavedTrips(tripsRes.data || []);
        setFavorites(favsRes.data || []);
        setHistory(histRes.data || []);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setIsLoadingData(false);
      }
    };
    fetchAll();
  }, [user]);

  const handleDelete = useCallback(async (table: 'saved_trips' | 'favorites' | 'trip_history', id: string) => {
    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      await supabase.from(table).delete().eq('id', id);
      toast.success('Item deleted');
    } catch {
      toast.error('Failed to delete item');
    }
    if (table === 'saved_trips') setSavedTrips((prev) => prev.filter((t) => t.id !== id));
    if (table === 'favorites') setFavorites((prev) => prev.filter((f) => f.id !== id));
    if (table === 'trip_history') setHistory((prev) => prev.filter((h) => h.id !== id));
  }, []);

  if (authLoading || (!user && !authLoading)) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </section>
    );
  }

  if (!user) return null;

  // Computed stats
  const dnaReports = favorites.filter((f) => f.feature_type === 'cultural-dna');
  const uniqueDestinations = new Set(savedTrips.map((t) => t.destination)).size;
  const thisMonthJourneys = history.filter((h) => {
    const d = new Date(h.created_at);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  const stats = [
    { label: 'Saved Trips', value: savedTrips.length, icon: Map, color: 'text-blue-600', bg: 'bg-blue-500/10' },
    { label: 'Favorites', value: favorites.length, icon: Heart, color: 'text-rose-600', bg: 'bg-rose-500/10' },
    { label: 'Recent Journeys', value: history.length, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
    { label: 'DNA Reports', value: dnaReports.length, icon: Dna, color: 'text-violet-600', bg: 'bg-violet-500/10' },
    { label: 'Destinations', value: uniqueDestinations, icon: MapPin, color: 'text-amber-600', bg: 'bg-amber-500/10' },
    { label: 'This Month', value: thisMonthJourneys, icon: CalendarDays, color: 'text-sky-600', bg: 'bg-sky-500/10' },
  ];

  const tabs: { id: Tab; label: string; icon: typeof User }[] = [
    { id: 'overview', label: 'Overview', icon: Globe },
    { id: 'saved', label: 'Saved Trips', icon: Map },
    { id: 'favorites', label: 'Favorites', icon: Heart },
    { id: 'history', label: 'Recent Journeys', icon: Clock },
    { id: 'dna', label: 'DNA Reports', icon: Dna },
  ];

  return (
    <section className="page-wrap">
      <Container className="max-w-[1320px]">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <motion.div custom={0} variants={fadeUp} className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary">
              <User className="h-7 w-7" />
            </div>
            <div>
              <div><span className="eyebrow">Your travel shelf</span><h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Welcome back, {user.user_metadata?.full_name?.split(' ')[0] || 'Explorer'}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">{user.email}</p></div>
            </div>
          </motion.div>
          <motion.div custom={1} variants={fadeUp} className="flex gap-2">
            <Link href="/explore">
              <Button className="rounded-xl gap-2 font-semibold">
                <Sparkles className="h-4 w-4" />
                Explore
              </Button>
            </Link>
            <Button variant="outline" className="rounded-xl gap-2" onClick={signOut}>
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </motion.div>
        </motion.div>

        {/* Statistics Cards */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              custom={i + 2}
              variants={fadeUp}
              className="rounded-2xl border border-border/50 bg-card p-4 transition-all hover:border-primary/20 hover:shadow-sm"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <p className="mt-3 text-2xl font-bold text-foreground">
                {isLoadingData ? '—' : stat.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tab Navigation */}
        <div className="mt-8 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="Your dashboard sections" className="flex gap-1 overflow-x-auto rounded-2xl border border-primary/10 bg-white p-1.5 lg:mt-0 lg:flex-col lg:gap-1 lg:self-start lg:p-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={activeTab === tab.id}
              className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-[#e8f0eb] text-primary shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {isLoadingData ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {Array.from({ length: 6 }).map((_, i) => <StatSkeleton key={i} />)}
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
              </div>
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => <ListItemSkeleton key={i} />)}
              </div>
            </div>
          ) : (
            <>
              {/* OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                  {/* Quick Actions */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <QuickAction
                      href="/explore/trip-planner"
                      icon={Map}
                      title="Plan a New Trip"
                      description="AI-powered cultural itinerary"
                      color="text-blue-600"
                      bg="bg-blue-500/10"
                    />
                    <QuickAction
                      href="/explore/cultural-dna"
                      icon={Dna}
                      title="Generate DNA Report"
                      description="Deep cultural analysis"
                      color="text-violet-600"
                      bg="bg-violet-500/10"
                    />
                    <QuickAction
                      href="/explore/map"
                      icon={Globe}
                      title="Explore the Map"
                      description="Interactive cultural map"
                      color="text-emerald-600"
                      bg="bg-emerald-500/10"
                    />
                  </div>

                  {/* Recent Activity */}
                  <div className="rounded-2xl border border-border/50 bg-card p-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
                      <button
                        onClick={() => setActiveTab('history')}
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        View All
                      </button>
                    </div>
                    {history.length === 0 ? (
                      <p className="mt-4 text-sm text-muted-foreground">No activity yet. Start exploring!</p>
                    ) : (
                      <div className="mt-4 space-y-3">
                        {history.slice(0, 5).map((item) => (
                          <div key={item.id} className="flex items-center gap-3 rounded-xl border border-border/30 bg-muted/20 p-3">
                            <Clock className="h-4 w-4 shrink-0 text-muted-foreground" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                                  {(item.feature_type || '').replace('-', ' ')}
                                </span>
                                <span className="truncate text-sm text-foreground">
                                  {getQueryLabel(item.query_params)}
                                </span>
                              </div>
                              <p className="text-xs text-muted-foreground/70">
                                {formatRelativeDate(item.created_at)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Saved Trips Preview */}
                  {savedTrips.length > 0 && (
                    <div className="rounded-2xl border border-border/50 bg-card p-6">
                      <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-foreground">Saved Trips</h2>
                        <button
                          onClick={() => setActiveTab('saved')}
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          View All ({savedTrips.length})
                        </button>
                      </div>
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {savedTrips.slice(0, 4).map((trip) => (
                          <div key={trip.id} className="rounded-xl border border-border/40 bg-muted/10 p-4">
                            <h3 className="font-semibold text-foreground">{trip.title}</h3>
                            <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              {trip.destination}
                              <span>•</span>
                              {trip.duration}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* SAVED TRIPS TAB */}
              {activeTab === 'saved' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {savedTrips.length === 0 ? (
                    <EmptyState
                      message="No saved trips yet"
                      description="Plan a culturally immersive trip and save it here."
                      href="/explore/trip-planner"
                      icon={Map}
                    />
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {savedTrips.map((trip) => (
                        <div
                          key={trip.id}
                          className="group rounded-2xl border border-border/50 bg-card p-5 transition-all hover:border-primary/20 hover:shadow-md"
                        >
                          <div className="flex items-start justify-between">
                            <div className="min-w-0 flex-1">
                              <h3 className="truncate text-base font-semibold text-foreground">{trip.title}</h3>
                              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-600">
                                  <MapPin className="h-3 w-3" />
                                  {trip.destination}
                                </span>
                                {trip.duration && (
                                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                                    {trip.duration}
                                  </span>
                                )}
                                {trip.budget && (
                                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs capitalize text-muted-foreground">
                                    {trip.budget}
                                  </span>
                                )}
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete('saved_trips', trip.id)}
                              className="h-8 w-8 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <p className="mt-3 text-xs text-muted-foreground/70">
                            Saved on {new Date(trip.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* FAVORITES TAB */}
              {activeTab === 'favorites' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {favorites.length === 0 ? (
                    <EmptyState
                      message="No favorites yet"
                      description="Explore cultures and save your best discoveries."
                      href="/explore"
                      icon={Heart}
                    />
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {favorites.map((fav) => (
                        <div
                          key={fav.id}
                          className="group rounded-2xl border border-border/50 bg-card p-5 transition-all hover:border-primary/20 hover:shadow-md"
                        >
                          <div className="flex items-start justify-between">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="rounded-lg bg-rose-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose-600">
                                  {(fav.feature_type || '').replace('-', ' ')}
                                </span>
                              </div>
                              <h3 className="mt-2 truncate text-base font-semibold text-foreground">{fav.title}</h3>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete('favorites', fav.id)}
                              className="h-8 w-8 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <p className="mt-2 text-xs text-muted-foreground/70">
                            Saved on {new Date(fav.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* HISTORY TAB */}
              {activeTab === 'history' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {history.length === 0 ? (
                    <EmptyState
                      message="No journeys yet"
                      description="Start exploring cultures to build your history."
                      href="/explore"
                      icon={Clock}
                    />
                  ) : (
                    <div className="space-y-3">
                      {history.map((item) => (
                        <div
                          key={item.id}
                          className="group flex items-center gap-4 rounded-xl border border-border/50 bg-card p-4 transition-all hover:border-primary/20 hover:shadow-sm"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Clock className="h-5 w-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                                {(item.feature_type || '').replace('-', ' ')}
                              </span>
                              <span className="truncate text-sm font-medium text-foreground">
                                {getQueryLabel(item.query_params)}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-muted-foreground/70">
                              {formatRelativeDate(item.created_at)}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete('trip_history', item.id)}
                            className="h-8 w-8 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* DNA REPORTS TAB */}
              {activeTab === 'dna' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {dnaReports.length === 0 ? (
                    <EmptyState
                      message="No DNA Reports yet"
                      description="Generate a Cultural DNA Report to see a deep analysis here."
                      href="/explore/cultural-dna"
                      icon={Dna}
                    />
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {dnaReports.map((report) => (
                        <div
                          key={report.id}
                          className="group rounded-2xl border border-border/50 bg-card p-5 transition-all hover:border-violet-300/40 hover:shadow-md"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                                <Dna className="h-5 w-5 text-violet-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-foreground">{report.title}</h3>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(report.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-primary"
                                title="View Report"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDelete('favorites', report.id)}
                                className="h-8 w-8 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </>
          )}
        </div></div>
      </Container>
    </section>
  );
}

// --- Helper Components ---

function QuickAction({
  href,
  icon: Icon,
  title,
  description,
  color,
  bg,
}: {
  href: string;
  icon: typeof Map;
  title: string;
  description: string;
  color: string;
  bg: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-border/50 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg"
    >
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${bg}`}>
        <Icon className={`h-6 w-6 ${color}`} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
    </Link>
  );
}

function EmptyState({
  message,
  description,
  href,
  icon: Icon,
}: {
  message: string;
  description: string;
  href: string;
  icon: typeof Map;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-border/60 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
        <Icon className="h-7 w-7 text-muted-foreground" />
      </div>
      <p className="mt-4 text-sm font-semibold text-foreground">{message}</p>
      <p className="mt-1 max-w-xs text-sm text-muted-foreground">{description}</p>
      <Link href={href}>
        <Button size="sm" className="mt-5 rounded-xl gap-2">
          <ExternalLink className="h-3.5 w-3.5" />
          Go Explore
        </Button>
      </Link>
    </div>
  );
}

// --- Utility Functions ---

function getQueryLabel(params: unknown): string {
  const p = params as Record<string, string> | null;
  if (!p) return 'Query';
  return p.destination || p.culture || p.location || p.topic || p.country || 'Query';
}

function formatRelativeDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
