'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Check, ChevronRight, MapPin, Sparkles, X } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

type Artisan = {
  id: string;
  name: string;
  craft: string;
  city: string;
  region: string;
  years: number;
  image: string;
  bio: string;
  story: string;
};

const artisans: Artisan[] = [
  { id: 'sample-1', name: 'Meera Rathore', craft: 'Block printing', city: 'Jaipur', region: 'Rajasthan', years: 18, image: 'photo-1565193566173-7a0ee3dbe261', bio: 'A sample profile about the patient rhythm of hand printing: carved wooden blocks, layered color and the small variations that make each cloth feel personal.', story: 'Block printing uses carved blocks to build a repeating design by hand. Jaipur and nearby towns are known for distinct printing traditions, with motifs, dyes and processes varying between communities and workshops.' },
  { id: 'sample-2', name: 'Arjun Prajapati', craft: 'Pottery', city: 'Khurja', region: 'Uttar Pradesh', years: 24, image: 'photo-1578749556568-bc2c40e68b61', bio: 'A sample studio profile exploring clay preparation, wheel work and the lively glazes associated with the region’s ceramic practice.', story: 'Pottery is shaped by local clay, kiln practice and community knowledge. Khurja is widely associated with glazed ceramics; techniques and workshop histories differ, so this overview does not describe a verified artisan.' },
  { id: 'sample-3', name: 'Farida Memon', craft: 'Handloom weaving', city: 'Bhuj', region: 'Gujarat', years: 16, image: 'photo-1513364776144-60967b0f800f', bio: 'A sample profile celebrating patient loom work, regional motifs and the way color stories travel through generations of textile making.', story: 'Handloom traditions across Gujarat are diverse and community-specific. Weaving knowledge often includes yarn preparation, loom setup and pattern planning; this sample profile is illustrative, not a verified practitioner biography.' },
  { id: 'sample-4', name: 'Devika Sharma', craft: 'Miniature painting', city: 'Udaipur', region: 'Rajasthan', years: 12, image: 'photo-1579783902614-a3fb3927b6a5', bio: 'A sample artist profile focused on fine brushwork, mineral color and storytelling through small, carefully layered scenes.', story: 'Rajasthan’s miniature painting traditions include multiple regional schools and changing court, devotional and contemporary contexts. Materials and methods vary; this is a general introduction, not a verified artist account.' },
];

const craftOptions = ['All crafts', 'Block printing', 'Pottery', 'Handloom weaving', 'Miniature painting'];
const photoUrl = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=82`;

function localDateInput() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

export default function LocalArtisansPage() {
  const [destination, setDestination] = useState('');
  const [craftFilter, setCraftFilter] = useState('All crafts');
  const [selected, setSelected] = useState<Artisan | null>(null);
  const [story, setStory] = useState('');
  const [storyError, setStoryError] = useState('');
  const [storyLoading, setStoryLoading] = useState(false);
  const [inquiry, setInquiry] = useState({ name: '', email: '', workshop: '', date: '' });
  const [inquiryConfirmed, setInquiryConfirmed] = useState(false);

  const visibleArtisans = useMemo(() => artisans.filter((artisan) =>
    (craftFilter === 'All crafts' || artisan.craft === craftFilter) &&
    (!destination.trim() || `${artisan.city} ${artisan.region}`.toLowerCase().includes(destination.trim().toLowerCase()))
  ), [craftFilter, destination]);

  async function discoverStory(artisan: Artisan) {
    setStory('');
    setStoryError('');
    setStoryLoading(true);
    try {
      const response = await fetch('/api/ai/craft-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ craft: artisan.craft, region: `${artisan.city}, ${artisan.region}`, category: artisan.craft.toLowerCase() }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Craft story generation failed.');
      setStory(data.result);
    } catch (error) {
      setStoryError(error instanceof Error ? error.message : 'Craft story generation failed. Please try again.');
    } finally {
      setStoryLoading(false);
    }
  }

  function submitInquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!inquiry.name.trim() || !inquiry.email.trim() || !inquiry.workshop || !inquiry.date) return;
    setInquiryConfirmed(true);
  }

  return (
    <>
      <section className="relative overflow-hidden bg-[#edf1e9] pb-12 pt-14 sm:pb-16 sm:pt-20">
        <div aria-hidden="true" className="absolute -right-20 -top-40 h-[430px] w-[430px] rounded-full border border-primary/10" />
        <Container className="relative max-w-[1320px]">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="eyebrow">Made by hand, held by culture</span>
            <h1 className="section-title mt-4 text-4xl font-semibold sm:text-6xl">Meet the hands behind the <span className="font-display font-normal italic text-primary">heritage.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">Explore craft traditions, learn how they travel through place and time, and shape a thoughtful workshop inquiry.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/explore" className="rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-bold text-primary">Explore</Link>
              <Link href="/explore/hidden-gems" className="rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-bold text-primary">Hidden Gems <ChevronRight className="ml-1 inline h-4 w-4" /></Link>
              <span className="rounded-full bg-[#fff8e9] px-4 py-2 text-sm font-bold text-[#755724]">Sample artisan profiles</span>
            </div>
          </motion.div>
          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            {[['01', 'Find a tradition', 'Filter sample profiles by destination and craft.'], ['02', 'Learn the story', 'Ask Gemini for a regional craft overview.'], ['03', 'Plan an inquiry', 'Draft a workshop inquiry in demo mode.']].map(([number, title, copy]) => <div key={number} className="rounded-2xl border border-primary/10 bg-white/85 p-4"><span className="text-xs font-extrabold text-[#a9823d]">{number}</span><h2 className="mt-2 font-bold">{title}</h2><p className="mt-1 text-sm text-muted-foreground">{copy}</p></div>)}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16" aria-labelledby="artisan-list-heading">
        <Container className="max-w-[1320px]">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div><span className="eyebrow">A first look</span><h2 id="artisan-list-heading" className="section-title mt-3 text-3xl font-semibold sm:text-4xl">Local craft profiles</h2><p className="mt-2 text-sm text-muted-foreground">These are illustrative sample profiles, not verified or GPS-discovered artisans.</p></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Destination<input value={destination} onChange={(event) => setDestination(event.target.value)} placeholder="Try Jaipur or Gujarat" className="mt-1.5 h-11 w-full rounded-xl px-3 text-sm font-medium normal-case tracking-normal text-foreground" /></label>
              <label className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Craft category<select value={craftFilter} onChange={(event) => setCraftFilter(event.target.value)} className="mt-1.5 h-11 w-full rounded-xl px-3 text-sm font-medium normal-case tracking-normal text-foreground">{craftOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
            </div>
          </div>
          {visibleArtisans.length > 0 ? <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {visibleArtisans.map((artisan, index) => <motion.article key={artisan.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="group overflow-hidden rounded-[23px] border border-primary/10 bg-white shadow-[0_12px_34px_rgb(7_26_23_/_4%)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_48px_rgb(7_26_23_/_12%)]">
              <div className="relative aspect-[1.08] overflow-hidden bg-secondary"><Image src={photoUrl(artisan.image)} alt={`Illustrative craft photograph for sample profile ${artisan.name}`} fill sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 300px" className="object-cover transition-transform duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#071a17]/70 via-transparent to-transparent" /><span className="absolute left-3 top-3 rounded-full border border-white/50 bg-[#071a17]/60 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white">Sample profile</span><span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-xs font-bold text-white"><MapPin className="h-3.5 w-3.5" />{artisan.city}, {artisan.region}</span></div>
              <div className="p-4"><div className="flex items-start justify-between gap-2"><div><h3 className="font-extrabold tracking-tight">{artisan.name}</h3><p className="mt-1 text-xs font-bold text-primary">{artisan.craft}</p></div><span className="rounded-full bg-[#f7f2e8] px-2 py-1 text-[10px] font-bold text-[#765c29]">{artisan.years} yrs</span></div><p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{artisan.bio}</p><Button type="button" variant="outline" onClick={() => setSelected(artisan)} className="mt-4 h-10 w-full rounded-xl border-primary/20 font-bold">View sample profile <ArrowRight className="ml-2 h-4 w-4" /></Button><Button type="button" onClick={() => void discoverStory(artisan)} className="mt-2 h-10 w-full rounded-xl bg-primary font-bold"><Sparkles className="mr-2 h-4 w-4" />Discover craft story</Button></div>
            </motion.article>)}
          </div> : <div className="mt-7 rounded-3xl border border-dashed border-primary/20 bg-white p-10 text-center"><MapPin className="mx-auto text-primary" /><h3 className="mt-3 font-extrabold">No sample profiles match</h3><p className="mt-1 text-sm text-muted-foreground">Try a destination represented in this sample collection.</p><button type="button" onClick={() => setDestination('')} className="mt-3 text-sm font-extrabold text-primary">Clear destination</button></div>}
        </Container>
      </section>

      {(storyLoading || storyError || story) && <section className="pb-12" aria-live="polite"><Container className="max-w-5xl">
        <div className="rounded-[25px] border border-primary/10 bg-white p-5 shadow-sm sm:p-7">
          {storyLoading && <div role="status" className="animate-pulse"><span className="eyebrow">CultureLens AI</span><h2 className="mt-3 text-xl font-bold">Researching the craft story…</h2><div className="mt-4 h-3 w-full rounded bg-secondary" /><div className="mt-2 h-3 w-5/6 rounded bg-secondary" /><div className="mt-2 h-3 w-2/3 rounded bg-secondary" /></div>}
          {storyError && <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"><strong>Craft story unavailable.</strong><p className="mt-1">{storyError}</p></div>}
          {story && <><span className="eyebrow">CultureLens AI · craft context</span><div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-foreground">{story}</div></>}
        </div>
      </Container></section>}

      <section id="workshop-inquiry" className="border-y border-primary/5 bg-white py-12 sm:py-16">
        <Container className="grid max-w-[1320px] gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <div><span className="eyebrow">A thoughtful next step</span><h2 className="section-title mt-3 text-3xl font-semibold sm:text-4xl">Workshop inquiry</h2><p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground">Choose a sample workshop to see how the inquiry form works. This project has no workshop booking table or artisan booking integration, so submissions stay in this demo page.</p><div className="mt-5 rounded-2xl border border-[#ead9b5] bg-[#fff9ed] p-4 text-sm text-[#6b5120]"><strong>Demo inquiry only.</strong> A confirmation means the form validated in your browser. It is not sent to an artisan and no booking is made.</div></div>
          <div className="rounded-[25px] border border-primary/10 bg-[#fafaf8] p-5 sm:p-7">
            {inquiryConfirmed ? <div role="status" className="py-6 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-secondary text-primary"><Check /></span><h3 className="mt-4 text-xl font-bold">Demo form validated</h3><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">Your inquiry details passed the required-field checks. They were not sent or saved, and no workshop has been booked.</p><button type="button" onClick={() => setInquiryConfirmed(false)} className="mt-4 text-sm font-bold text-primary hover:underline">Edit inquiry</button></div> : <form onSubmit={submitInquiry} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold">Your name *<input required maxLength={100} value={inquiry.name} onChange={(event) => setInquiry({ ...inquiry, name: event.target.value })} autoComplete="name" className="mt-1.5 h-11 w-full rounded-xl px-3" placeholder="Name" /></label><label className="text-sm font-semibold">Email address *<input required type="email" maxLength={254} value={inquiry.email} onChange={(event) => setInquiry({ ...inquiry, email: event.target.value })} autoComplete="email" className="mt-1.5 h-11 w-full rounded-xl px-3" placeholder="you@example.com" /></label></div>
              <label className="block text-sm font-semibold">Workshop *<select required value={inquiry.workshop} onChange={(event) => setInquiry({ ...inquiry, workshop: event.target.value })} className="mt-1.5 h-11 w-full rounded-xl px-3"><option value="">Choose a sample workshop</option>{craftOptions.slice(1).map((craft) => <option key={craft} value={craft}>{craft} · sample</option>)}</select></label>
              <label className="block text-sm font-semibold">Preferred date *<span className="relative mt-1.5 block"><CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" /><input required type="date" min={localDateInput()} value={inquiry.date} onChange={(event) => setInquiry({ ...inquiry, date: event.target.value })} className="h-11 w-full rounded-xl pl-10 pr-3" /></span></label>
              <Button type="submit" className="h-12 w-full rounded-xl font-bold">Validate demo inquiry <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </form>}
          </div>
        </Container>
      </section>

      <AnimatePresence>
        {selected && <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071a17]/65 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <motion.section role="dialog" aria-modal="true" aria-labelledby="sample-profile-title" className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[26px] bg-white shadow-2xl" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }}>
            <button type="button" aria-label="Close sample profile" onClick={() => setSelected(null)} className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-foreground shadow hover:bg-white"><X /></button>
            <div className="relative h-56 sm:h-72"><Image src={photoUrl(selected.image)} alt={`Illustrative craft photograph for sample profile ${selected.name}`} fill sizes="(max-width: 640px) 100vw, 672px" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#071a17]/55 to-transparent" /><span className="absolute bottom-4 left-5 rounded-full bg-[#071a17]/70 px-3 py-1.5 text-xs font-bold text-white">Illustrative sample profile</span></div>
            <div className="p-5 sm:p-7"><span className="eyebrow">{selected.craft}</span><h2 id="sample-profile-title" className="mt-2 text-2xl font-semibold">{selected.name}</h2><p className="mt-2 text-sm font-semibold text-primary">{selected.city}, {selected.region} · {selected.years} years of sample experience</p><p className="mt-4 text-sm leading-7 text-muted-foreground">{selected.bio}</p><p className="mt-3 text-xs leading-5 text-muted-foreground">This profile and biography are sample content. They do not refer to a verified artisan or workshop.</p><a href="#workshop-inquiry" onClick={() => setSelected(null)} className="mt-5 inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-bold text-white hover:bg-primary/90">View demo workshop inquiry <ArrowRight className="ml-2 h-4 w-4" /></a></div>
          </motion.section>
        </motion.div>}
      </AnimatePresence>
    </>
  );
}
