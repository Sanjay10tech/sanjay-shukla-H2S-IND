import type { Metadata } from 'next';
import { Container } from '@/components/ui/container';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the CultureLens AI team. We love hearing from our community.',
};

export default function ContactPage() {
  return (
    <section className="py-20">
      <Container>
        <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Have questions or feedback? We&apos;d love to hear from you.
        </p>
      </Container>
    </section>
  );
}
