import type { Metadata } from 'next';
import { Container } from '@/components/ui/container';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'Terms for using CultureLens AI.',
};

export default function TermsPage() {
  return (
    <section className="page-wrap">
      <Container className="max-w-3xl">
        <span className="eyebrow">Use thoughtfully</span>
        <h1 className="section-title mt-4 text-4xl font-semibold sm:text-5xl">Terms of use</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          CultureLens AI is a cultural travel discovery tool. By using it, you agree to use the
          service lawfully and respectfully.
        </p>
        <div className="mt-8 space-y-7 rounded-[24px] border border-primary/10 bg-white p-6 sm:p-9">
          <section>
            <h2 className="font-extrabold">AI-generated information</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Generated stories, itineraries and cultural guidance can be incomplete or incorrect.
              Treat them as starting points, verify important details with trusted local and primary
              sources, and follow current instructions from local authorities and communities.
            </p>
          </section>
          <section>
            <h2 className="font-extrabold">Your account</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Keep your account credentials private. You are responsible for activity performed
              through your account and for information you choose to submit to AI features.
            </p>
          </section>
          <section>
            <h2 className="font-extrabold">Availability and third-party services</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Authentication, data storage and AI features depend on connected third-party services
              and may occasionally be unavailable. The application will show an error when a service
              cannot complete a request.
            </p>
          </section>
          <section>
            <h2 className="font-extrabold">Respectful travel</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Respect local customs, sacred places, privacy, access rules and the people who live in
              the places you visit.
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}
