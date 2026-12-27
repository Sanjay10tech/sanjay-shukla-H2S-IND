import Image from 'next/image';
import Link from 'next/link';
import { Compass, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/container';

export function AuthShell({
  children,
  mode,
}: {
  children: React.ReactNode;
  mode: 'login' | 'signup';
}) {
  return (
    <section className="page-wrap pt-6 sm:pt-10">
      <Container className="max-w-[1120px]">
        <div
          data-mode={mode}
          className="grid min-h-[650px] overflow-hidden rounded-[30px] border border-primary/10 bg-white shadow-[0_24px_80px_rgb(7_26_23_/_9%)] lg:grid-cols-[.95fr_1.05fr]"
        >
          <aside className="relative hidden min-h-[650px] overflow-hidden bg-[#071a17] text-white lg:block">
            <Image
              src="/images/jaipur.jpg"
              alt="Hawa Mahal’s carved pink facade in Jaipur"
              fill
              priority
              sizes="(max-width: 1024px) 0vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071a17]/95 via-[#071a17]/35 to-[#071a17]/15" />
            <Link href="/" className="absolute left-8 top-8 z-10 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/15 backdrop-blur">
                <Compass size={19} className="text-[#e6c175]" />
              </span>
              <span className="font-extrabold tracking-tight">CultureLens AI</span>
            </Link>
            <div className="absolute inset-x-8 bottom-9 z-10 max-w-md">
              <span className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#e6c175]">
                A more thoughtful way to travel
              </span>
              <h2 className="font-display mt-4 text-4xl leading-[1.08]">
                The best journeys begin when you look a little closer.
              </h2>
              <p className="mt-4 text-sm leading-6 text-white/70">
                Stories, traditions and local knowledge make every destination richer.
              </p>
              <div className="mt-7 flex items-center gap-2 text-xs font-semibold text-white/70">
                <ShieldCheck size={15} className="text-[#e6c175]" /> Your account stays yours.
                Always.
              </div>
            </div>
          </aside>
          <div className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-14">
            <div className="w-full max-w-[420px]">{children}</div>
          </div>
        </div>
      </Container>
    </section>
  );
}
