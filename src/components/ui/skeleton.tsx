import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn('animate-pulse rounded-lg bg-muted', className)}
      aria-hidden="true"
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-border/50 bg-card p-5">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-xl" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    </div>
  );
}

export function StatSkeleton() {
  return (
    <div className="rounded-2xl border border-border/50 bg-card p-4">
      <Skeleton className="h-10 w-10 rounded-xl" />
      <Skeleton className="mt-3 h-7 w-12" />
      <Skeleton className="mt-1 h-3 w-20" />
    </div>
  );
}

export function ListItemSkeleton() {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border/50 bg-card p-4">
      <Skeleton className="h-10 w-10 shrink-0 rounded-xl" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}

export function FormSkeleton() {
  return (
    <div className="space-y-5 rounded-2xl border border-border/60 bg-card p-6 sm:p-8">
      <div>
        <Skeleton className="h-4 w-24" />
        <Skeleton className="mt-2 h-12 w-full rounded-xl" />
      </div>
      <div className="grid grid-cols-2 gap-5">
        <div>
          <Skeleton className="h-4 w-20" />
          <Skeleton className="mt-2 h-12 w-full rounded-xl" />
        </div>
        <div>
          <Skeleton className="h-4 w-16" />
          <Skeleton className="mt-2 h-12 w-full rounded-xl" />
        </div>
      </div>
      <Skeleton className="h-12 w-full rounded-xl" />
    </div>
  );
}
