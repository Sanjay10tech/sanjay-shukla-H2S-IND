import type { Metadata } from 'next';
import { Container } from '@/components/ui/container';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How CultureLens AI handles account and travel data.',
};

export default function PrivacyPage() {
  return (
    <section className="page-wrap">
      <Container className="max-w-3xl">
        <span className="eyebrow">Clear by design</span>
        <h1 className="section-title mt-4 text-4xl font-semibold sm:text-5xl">
          Privacy at CultureLens AI
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          This page describes the data flows implemented in this project. Review it alongside the
          privacy terms of the services you use.
        </p>
        <div className="mt-8 space-y-7 rounded-[24px] border border-primary/10 bg-white p-6 sm:p-9">
          <section>
            <h2 className="font-extrabold">Account and saved information</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              When Supabase is configured, sign-in details are handled by Supabase Auth. Saved
              journeys, favorites and trip history are stored in the connected Supabase project and
              are associated with your account.
            </p>
          </section>
          <section>
            <h2 className="font-extrabold">AI requests</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              When you submit a prompt or landmark image to an AI feature, the server sends the
              request to Google’s Gemini API to generate a response. The heritage scanner resizes
              supported images before sending them. Avoid submitting sensitive or personal
              information.
            </p>
          </section>
          <section>
            <h2 className="font-extrabold">Local settings</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Environment settings stay on the server except values explicitly prefixed with
              NEXT_PUBLIC_, which are intended for browser use. Never put private keys in public
              variables.
            </p>
          </section>
          <section>
            <h2 className="font-extrabold">Questions</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              For questions or corrections, use the project contact channel.
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}
