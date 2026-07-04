import type { Metadata } from 'next';
import { Container } from '@/components/ui/container';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about CultureLens AI — a platform using artificial intelligence to help people understand and appreciate diverse cultures worldwide.',
};

export default function AboutPage() {
  return (
    <section className="py-20">
      <Container>
        <h1 className="text-3xl font-bold tracking-tight">About CultureLens AI</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          CultureLens AI is a platform that uses artificial intelligence to help people understand
          and appreciate the diverse cultures of our world. We bridge gaps and build understanding
          through technology.
        </p>
      </Container>
    </section>
  );
}
