'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AudioLines, Camera, Headphones, IndianRupee, Play, Pause, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getGuide } from './guide-action';

const field = 'block w-full rounded-lg border bg-background p-2.5 text-base text-foreground';
const samples = [
  {
    title: 'Rajwada Palace, Indore',
    en: 'Look up at the stacked balconies of Rajwada Palace. The Holkar rulers built this palace in the heart of Indore. Notice how the stone base gives way to lighter wooden upper floors.',
    hi: 'इंदौर के राजवाड़ा महल की बालकनियों की ओर देखिए। शहर के बीचोंबीच यह महल होलकर शासकों ने बनवाया था। नीचे के पत्थर और ऊपर की मंज़िलों में लकड़ी के काम का अंतर देखिए।',
  },
  {
    title: 'Taj Mahal, Agra',
    en: 'Look across the reflecting pool toward the white marble dome. Shah Jahan commissioned this mausoleum in memory of Mumtaz Mahal. Look closely at the floral patterns created with inlaid stones.',
    hi: 'पानी के पार सफ़ेद संगमरमर के गुंबद को देखिए। शाहजहाँ ने मुमताज़ महल की याद में यह मकबरा बनवाया था। पास जाकर पत्थरों की जड़ाई से बने फूलों की आकृतियों को देखिए।',
  },
];
const modes = [
  { name: 'Voice Tour', icon: Headphones },
  { name: 'Budget Planner', icon: IndianRupee },
  { name: 'Heritage Scanner', icon: Camera },
];

function Player({ guide, sample }: { guide: (typeof samples)[number]; sample: boolean }) {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [state, setState] = useState('idle');
  const [notice, setNotice] = useState('');
  const active = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(
    () => () => {
      if (active.current) {
        active.current = null;
        window.speechSynthesis?.cancel();
      }
    },
    []
  );
  function stop() {
    active.current = null;
    window.speechSynthesis?.cancel();
    setState('idle');
    setNotice('');
  }
  function toggle() {
    const synth = window.speechSynthesis;
    if (!synth || !window.SpeechSynthesisUtterance)
      return setNotice('Speech is unavailable in this browser. Read the transcript below.');
    if (state === 'playing') {
      synth.pause();
      setState('paused');
      return;
    }
    if (state === 'paused') {
      synth.resume();
      setState('playing');
      return;
    }
    const voices = synth.getVoices();
    const voice = voices.find((v) => v.lang.toLowerCase().startsWith(lang));
    if (voices.length && !voice)
      return setNotice(
        'This device needs a ' + (lang === 'hi' ? 'Hindi' : 'English') + ' voice for playback.'
      );
    const utterance = new SpeechSynthesisUtterance(guide[lang]);
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    if (voice) utterance.voice = voice;
    active.current = utterance;
    utterance.onend = () => {
      if (active.current === utterance) {
        active.current = null;
        setState('idle');
      }
    };
    utterance.onerror = () => {
      if (active.current === utterance) {
        active.current = null;
        setState('idle');
        setNotice('Voice playback failed. Check your device speech settings.');
      }
    };
    setNotice('');
    setState('playing');
    synth.resume();
    synth.speak(utterance);
  }
  return (
    <div className="rounded-[22px] bg-[#0b2b23] p-5 text-white sm:p-6">
      <p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-[#e6c175]">
        {sample ? 'Sample audio tour' : 'AI suggestion · Check details locally'}
      </p>
      <h3 className="my-2 text-2xl font-semibold tracking-tight">{guide.title}</h3>
      <div className="my-5 flex h-8 items-center gap-1" aria-hidden="true">
        <AudioLines size={16} className="mr-2 shrink-0 text-[#e6c175]" />
        {Array.from({ length: 28 }, (_, index) => (
          <motion.span
            key={index}
            className="w-1 flex-1 rounded-full bg-[#e6c175]/75"
            animate={
              state === 'playing' ? { scaleY: [0.28, 0.95, 0.42, 0.75, 0.28] } : { scaleY: 0.28 }
            }
            transition={
              state === 'playing'
                ? {
                    duration: 0.95 + (index % 4) * 0.12,
                    delay: (index % 8) * 0.04,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : { duration: 0.18 }
            }
            style={{ transformOrigin: 'center' }}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 py-2">
        <select
          aria-label="Tour language"
          className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm text-white"
          value={lang}
          onChange={(e) => {
            stop();
            setLang(e.target.value === 'hi' ? 'hi' : 'en');
          }}
        >
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>
        <Button onClick={toggle}>
          {state === 'playing' ? <Pause size={15} /> : <Play size={15} />}
          {state === 'playing' ? 'Pause' : state === 'paused' ? 'Resume' : 'Play'}
        </Button>
        <Button
          variant="outline"
          onClick={stop}
          disabled={state === 'idle'}
          className="border-white/25 bg-white/5 text-white hover:bg-white/15 hover:text-white"
        >
          <Square size={14} />
          Stop
        </Button>
      </div>
      {notice && (
        <p role="status" className="text-sm text-destructive">
          {notice}
        </p>
      )}
      <p lang={lang} className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-white/75">
        {guide[lang]}
      </p>
    </div>
  );
}

function Budget() {
  const labels = [
    'Days',
    'Travelers',
    'Room per night (shared)',
    'Meals per person/day',
    'Travel per person/day',
    'Total budget',
  ];
  const [values, set] = useState(['2', '2', '1500', '400', '250', '5000']);
  const [days, people, room, food, travel, limit] = values.map(Number);
  const ok = values.every(
    (v, i) =>
      v !== '' &&
      Number.isInteger(+v) &&
      +v >= (i < 2 ? 1 : 0) &&
      +v <= [365, 100, 1e7, 1e7, 1e7, 1e10][i]
  );
  const total = (days - 1) * room + days * people * (food + travel);
  const budgetPercent = Math.min(total / Math.max(limit, 1), 1) * 100;
  const money = (n: number) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div>
        <h2 className="text-xl font-semibold">Estimated trip costs in INR</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {labels.map((label, i) => (
            <label key={label} className="text-sm font-medium">
              {label}
              <input
                className={field}
                type="number"
                min={i < 2 ? 1 : 0}
                max={[365, 100, 1e7, 1e7, 1e7, 1e10][i]}
                value={values[i]}
                onChange={(e) => set(values.map((v, j) => (j === i ? e.target.value : v)))}
              />
            </label>
          ))}
        </div>
      </div>
      <div
        aria-live="polite"
        className="rounded-[22px] border border-primary/10 bg-[#f3f5ef] p-5 sm:p-6"
      >
        {ok ? (
          <>
            <div className="flex items-center gap-4">
              <div
                className="grid h-24 w-24 shrink-0 place-items-center rounded-full"
                style={{ background: `conic-gradient(#0d9488 ${budgetPercent}%, #dce6dd 0)` }}
                aria-label={`${Math.round((total / Math.max(limit, 1)) * 100)} percent of budget used`}
              >
                <div className="grid h-[72px] w-[72px] place-items-center rounded-full bg-[#f3f5ef] text-center">
                  <span>
                    <strong className="block text-sm text-primary">
                      {money(Math.max(limit - total, 0))}
                    </strong>
                    <span className="text-[9px] font-extrabold uppercase tracking-wide text-muted-foreground">
                      left
                    </span>
                  </span>
                </div>
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wide text-muted-foreground">
                  Estimated group total
                </p>
                <strong className="mt-1 block text-2xl font-extrabold tracking-tight text-primary">
                  {money(total)}
                </strong>
                <p className="mt-1 text-xs text-muted-foreground">
                  {money(total / people)} per traveler
                </p>
              </div>
            </div>
            <p className="my-4 border-y py-3">
              Stay ({days - 1} nights) {money((days - 1) * room)}
              <br />
              Meals {money(days * people * food)}
              <br />
              Local travel {money(days * people * travel)}
            </p>
            <strong className={limit >= total ? 'text-primary' : 'text-destructive'}>
              {money(Math.abs(limit - total))} {limit >= total ? 'remaining' : 'over budget'}
            </strong>
            <p className="mt-2 text-sm text-muted-foreground">
              Uses your estimates for one shared room, meals and local travel. Excludes tickets and
              other expenses.
            </p>
          </>
        ) : (
          <p>Enter whole amounts of zero or more, 1–365 days and 1–100 travelers.</p>
        )}
      </div>
    </div>
  );
}

async function prepare(file: File) {
  if (
    !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
    file.size > 10 * 1024 * 1024
  )
    throw Error();
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 1024 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    for (const q of [0.84, 0.65, 0.45]) {
      const data = canvas.toDataURL('image/jpeg', q);
      if (data.length < 790000) return data;
    }
    throw Error();
  } finally {
    bitmap.close();
  }
}
function Guide({ scanner }: { scanner: boolean }) {
  const [place, setPlace] = useState('');
  const [photo, setPhoto] = useState('');
  const [guide, setGuide] = useState<(typeof samples)[number] | null>(scanner ? null : samples[0]);
  const [sample, setSample] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function select(file?: File) {
    if (!file) return;
    setBusy(true);
    setError('');
    setPhoto('');
    setGuide(null);
    try {
      setPhoto(await prepare(file));
    } catch {
      setError('Use a valid JPG, PNG or WebP image under 10 MB.');
    } finally {
      setBusy(false);
    }
  }
  async function generate() {
    setBusy(true);
    setError('');
    setGuide(null);
    try {
      const form = new FormData();
      if (scanner) {
        const bytes = Uint8Array.from(atob(photo.split(',')[1]), (c) => c.charCodeAt(0));
        form.set('photo', new Blob([bytes], { type: 'image/jpeg' }), 'landmark.jpg');
      } else form.set('place', place);
      const result = await getGuide(form);
      if (result.guide) {
        setGuide(result.guide);
        setSample(false);
      } else setError(result.error || 'Try again.');
    } catch {
      setError('Cannot reach the guide. Check your connection and retry.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div>
        <h2 className="mb-3 text-xl font-semibold">
          {scanner ? 'AI Heritage Scanner' : 'AI Voice Tour Guide'}
        </h2>
        {scanner ? (
          <>
            <p className="mb-4 text-sm">
              Choose a landmark photo or use your phone camera. Only scan sends the resized image to
              Gemini. Avoid personal photos.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Choose photo', 'Use camera'].map((name, i) => (
                <label
                  key={name}
                  className="cursor-pointer rounded-full border border-primary/15 bg-white px-4 py-2.5 text-xs font-bold text-primary transition hover:border-primary/35 hover:bg-[#f2f5ef] focus-within:ring-2"
                >
                  {name}
                  <input
                    type="file"
                    disabled={busy}
                    className="sr-only"
                    accept="image/jpeg,image/webp,image/png"
                    capture={i ? 'environment' : undefined}
                    onChange={(e) => {
                      void select(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                </label>
              ))}
            </div>
            {photo && (
              <div
                role="img"
                aria-label="Selected landmark preview"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  void select(event.dataTransfer.files?.[0]);
                }}
                className="relative mt-4 h-56 overflow-hidden rounded-[20px] border border-primary/15 bg-[#102d24] bg-contain bg-center bg-no-repeat"
                style={{ backgroundImage: 'url(' + photo + ')' }}
              >
                {busy && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ y: 0, opacity: 0.5 }}
                    animate={{ y: 216, opacity: 1 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-x-4 top-0 h-0.5 bg-[#e6c175] shadow-[0_0_18px_#e6c175]"
                  />
                )}
                <span className="absolute bottom-3 left-3 rounded-full bg-[#071a17]/75 px-3 py-1.5 text-[10px] font-bold text-white backdrop-blur">
                  Drop an image here to replace
                </span>
              </div>
            )}
          </>
        ) : (
          <>
            <label className="text-sm font-medium">
              Landmark and city
              <input
                className={field}
                value={place}
                disabled={busy}
                maxLength={100}
                placeholder="Hawa Mahal, Jaipur"
                onChange={(e) => setPlace(e.target.value)}
              />
            </label>
          </>
        )}
        <Button
          className="mt-4"
          onClick={generate}
          disabled={busy || (scanner ? !photo : place.trim().length < 2)}
        >
          {busy ? 'Working…' : scanner ? 'Scan landmark' : 'Generate tour'}
        </Button>
        {!scanner && (
          <div className="mt-5">
            <p className="text-sm text-muted-foreground">Sample tours without an API key</p>
            {samples.map((g) => (
              <button
                key={g.title}
                className="mr-4 mt-2 text-sm font-medium text-primary underline"
                disabled={busy}
                onClick={() => {
                  setError('');
                  setSample(true);
                  setGuide(g);
                }}
              >
                {g.title}
              </button>
            ))}
          </div>
        )}
        {error && (
          <p role="alert" className="mt-3 text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
      {guide ? (
        <Player key={guide.title} guide={guide} sample={sample} />
      ) : (
        <div
          className="flex min-h-40 items-center justify-center rounded-xl bg-muted/40 p-6 text-center text-muted-foreground"
          role="status"
        >
          {busy ? 'Preparing your guide…' : 'Your Hindi and English audio guide will appear here.'}
        </div>
      )}
    </div>
  );
}

export function TravelTools() {
  const [mode, setMode] = useState(0);
  return (
    <section
      aria-label="Travel tools"
      className="mx-auto mt-8 max-w-5xl rounded-[26px] border border-primary/10 bg-white p-4 shadow-[0_18px_50px_rgb(7_26_23_/_6%)] sm:p-6"
    >
      <div className="mb-5 flex flex-wrap gap-2 border-b pb-4">
        {modes.map(({ name, icon: Icon }, i) => (
          <Button
            key={name}
            aria-pressed={mode === i}
            variant={mode === i ? 'default' : 'outline'}
            onClick={() => setMode(i)}
          >
            <Icon size={16} />
            {name}
          </Button>
        ))}
      </div>
      <div hidden={mode !== 1}>
        <Budget />
      </div>
      {mode !== 1 && <Guide key={mode} scanner={mode === 2} />}
    </section>
  );
}
