import { Container } from '@/components/ui/container';
import { FormSkeleton } from '@/components/ui/skeleton';

export default function ExploreLoading() {
  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-4xl">
        <div className="flex flex-col items-center text-center">
          <div className="h-14 w-14 animate-pulse rounded-2xl bg-muted" />
          <div className="mt-4 h-8 w-64 animate-pulse rounded-lg bg-muted" />
          <div className="mt-2 h-4 w-80 animate-pulse rounded-lg bg-muted" />
        </div>
        <div className="mt-10">
          <FormSkeleton />
        </div>
      </Container>
    </section>
  );
}
