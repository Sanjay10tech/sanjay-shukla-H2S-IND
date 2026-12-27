"use client";

import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Headphones,
  IndianRupee,
  Play,
  Pause,
  Square,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getGuide } from "./guide-action";

const field =
  "block w-full rounded-lg border bg-background p-2.5 text-base text-foreground";
const samples = [
  {
    title: "Rajwada Palace, Indore",
    en: "Look up at the stacked balconies of Rajwada Palace. The Holkar rulers built this palace in the heart of Indore. Notice how the stone base gives way to lighter wooden upper floors.",
    hi: "इंदौर के राजवाड़ा महल की बालकनियों की ओर देखिए। शहर के बीचोंबीच यह महल होलकर शासकों ने बनवाया था। नीचे के पत्थर और ऊपर की मंज़िलों में लकड़ी के काम का अंतर देखिए।",
  },
  {
    title: "Taj Mahal, Agra",
    en: "Look across the reflecting pool toward the white marble dome. Shah Jahan commissioned this mausoleum in memory of Mumtaz Mahal. Look closely at the floral patterns created with inlaid stones.",
    hi: "पानी के पार सफ़ेद संगमरमर के गुंबद को देखिए। शाहजहाँ ने मुमताज़ महल की याद में यह मकबरा बनवाया था। पास जाकर पत्थरों की जड़ाई से बने फूलों की आकृतियों को देखिए।",
  },
];
const modes = [
  { name: "Voice Tour", icon: Headphones },
  { name: "Budget Planner", icon: IndianRupee },
  { name: "Heritage Scanner", icon: Camera },
];

function Player({
  guide,
  sample,
}: {
  guide: (typeof samples)[number];
  sample: boolean;
}) {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [state, setState] = useState("idle");
  const [notice, setNotice] = useState("");
  const active = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(
    () => () => {
      if (active.current) {
        active.current = null;
        window.speechSynthesis?.cancel();
      }
    },
    [],
  );
  function stop() {
    active.current = null;
    window.speechSynthesis?.cancel();
    setState("idle");
    setNotice("");
  }
  function toggle() {
    const synth = window.speechSynthesis;
    if (!synth || !window.SpeechSynthesisUtterance)
      return setNotice(
        "Speech is unavailable in this browser. Read the transcript below.",
      );
    if (state === "playing") {
      synth.pause();
      setState("paused");
      return;
    }
    if (state === "paused") {
      synth.resume();
      setState("playing");
      return;
    }
    const voices = synth.getVoices();
    const voice = voices.find((v) => v.lang.toLowerCase().startsWith(lang));
    if (voices.length && !voice)
      return setNotice(
        "This device needs a " +
          (lang === "hi" ? "Hindi" : "English") +
          " voice for playback.",
      );
    const utterance = new SpeechSynthesisUtterance(guide[lang]);
    utterance.lang = lang === "hi" ? "hi-IN" : "en-IN";
    if (voice) utterance.voice = voice;
    active.current = utterance;
    utterance.onend = () => {
      if (active.current === utterance) {
        active.current = null;
        setState("idle");
      }
    };
    utterance.onerror = () => {
      if (active.current === utterance) {
        active.current = null;
        setState("idle");
        setNotice("Voice playback failed. Check your device speech settings.");
      }
    };
    setNotice("");
    setState("playing");
    synth.resume();
    synth.speak(utterance);
  }
  return (
    <div className="rounded-xl bg-primary/5 p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
        {sample ? "Sample audio tour" : "AI suggestion · Check details locally"}
      </p>
      <h3 className="my-2 text-xl font-semibold">{guide.title}</h3>
      <div className="flex flex-wrap items-center gap-2 py-2">
        <select
          aria-label="Tour language"
          className="rounded-md border bg-background p-2"
          value={lang}
          onChange={(e) => {
            stop();
            setLang(e.target.value === "hi" ? "hi" : "en");
          }}
        >
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>
        <Button onClick={toggle}>
          {state === "playing" ? <Pause size={15} /> : <Play size={15} />}
          {state === "playing"
            ? "Pause"
            : state === "paused"
              ? "Resume"
              : "Play"}
        </Button>
        <Button variant="outline" onClick={stop} disabled={state === "idle"}>
          <Square size={14} />
          Stop
        </Button>
      </div>
      {notice && (
        <p role="status" className="text-sm text-destructive">
          {notice}
        </p>
      )}
      <p lang={lang} className="mt-2 leading-relaxed">
        {guide[lang]}
      </p>
    </div>
  );
}

function Budget() {
  const labels = [
    "Days",
    "Travelers",
    "Room per night (shared)",
    "Meals per person/day",
    "Travel per person/day",
    "Total budget",
  ];
  const [values, set] = useState(["2", "2", "1500", "400", "250", "5000"]);
  const [days, people, room, food, travel, limit] = values.map(Number);
  const ok = values.every(
    (v, i) =>
      v !== "" &&
      Number.isInteger(+v) &&
      +v >= (i < 2 ? 1 : 0) &&
      +v <= [365, 100, 1e7, 1e7, 1e7, 1e10][i],
  );
  const total = (days - 1) * room + days * people * (food + travel);
  const money = (n: number) =>
    "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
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
                onChange={(e) =>
                  set(values.map((v, j) => (j === i ? e.target.value : v)))
                }
              />
            </label>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="rounded-xl bg-primary/5 p-5">
        {ok ? (
          <>
            <p>Estimated group total</p>
            <strong className="block py-2 text-4xl text-primary">
              {money(total)}
            </strong>
            <p>{money(total / people)} per person</p>
            <p className="my-4 border-y py-3">
              Stay ({days - 1} nights) {money((days - 1) * room)}
              <br />
              Meals {money(days * people * food)}
              <br />
              Local travel {money(days * people * travel)}
            </p>
            <strong>
              {money(Math.abs(limit - total))}{" "}
              {limit >= total ? "remaining" : "over budget"}
            </strong>
            <p className="mt-2 text-sm text-muted-foreground">
              Uses your estimates for one shared room, meals and local travel.
              Excludes tickets and other expenses.
            </p>
          </>
        ) : (
          <p>
            Enter whole amounts of zero or more, 1–365 days and 1–100 travelers.
          </p>
        )}
      </div>
    </div>
  );
}

async function prepare(file: File) {
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 10 * 1024 * 1024
  )
    throw Error();
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 1024 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas
      .getContext("2d")!
      .drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    for (const q of [0.84, 0.65, 0.45]) {
      const data = canvas.toDataURL("image/jpeg", q);
      if (data.length < 790000) return data;
    }
    throw Error();
  } finally {
    bitmap.close();
  }
}
function Guide({ scanner }: { scanner: boolean }) {
  const [place, setPlace] = useState("");
  const [photo, setPhoto] = useState("");
  const [guide, setGuide] = useState<(typeof samples)[number] | null>(
    scanner ? null : samples[0],
  );
  const [sample, setSample] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function select(file?: File) {
    if (!file) return;
    setBusy(true);
    setError("");
    setPhoto("");
    setGuide(null);
    try {
      setPhoto(await prepare(file));
    } catch {
      setError("Use a valid JPG, PNG or WebP image under 10 MB.");
    } finally {
      setBusy(false);
    }
  }
  async function generate() {
    setBusy(true);
    setError("");
    setGuide(null);
    try {
      const form = new FormData();
      if (scanner) {
        const bytes = Uint8Array.from(atob(photo.split(",")[1]), (c) =>
          c.charCodeAt(0),
        );
        form.set(
          "photo",
          new Blob([bytes], { type: "image/jpeg" }),
          "landmark.jpg",
        );
      } else form.set("place", place);
      const result = await getGuide(form);
      if (result.guide) {
        setGuide(result.guide);
        setSample(false);
      } else setError(result.error || "Try again.");
    } catch {
      setError("Cannot reach the guide. Check your connection and retry.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div>
        <h2 className="mb-3 text-xl font-semibold">
          {scanner ? "AI Heritage Scanner" : "AI Voice Tour Guide"}
        </h2>
        {scanner ? (
          <>
            <p className="mb-4 text-sm">
              Choose a landmark photo or use your phone camera. Only scan sends
              the resized image to Gemini. Avoid personal photos.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Choose photo", "Use camera"].map((name, i) => (
                <label
                  key={name}
                  className="cursor-pointer rounded-lg border px-3 py-2 text-sm focus-within:ring-2"
                >
                  {name}
                  <input
                    type="file"
                    disabled={busy}
                    className="sr-only"
                    accept="image/jpeg,image/webp,image/png"
                    capture={i ? "environment" : undefined}
                    onChange={(e) => {
                      void select(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </label>
              ))}
            </div>
            {photo && (
              <div
                role="img"
                aria-label="Selected landmark preview"
                className="mt-3 h-48 rounded-lg bg-muted bg-contain bg-center bg-no-repeat"
                style={{ backgroundImage: "url(" + photo + ")" }}
              />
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
          {busy ? "Working…" : scanner ? "Scan landmark" : "Generate tour"}
        </Button>
        {!scanner && (
          <div className="mt-5">
            <p className="text-sm text-muted-foreground">
              Sample tours without an API key
            </p>
            {samples.map((g) => (
              <button
                key={g.title}
                className="mr-4 mt-2 text-sm font-medium text-primary underline"
                disabled={busy}
                onClick={() => {
                  setError("");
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
          {busy
            ? "Preparing your guide…"
            : "Your Hindi and English audio guide will appear here."}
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
      className="mx-auto mt-8 max-w-5xl rounded-2xl border bg-card p-4 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex flex-wrap gap-2 border-b pb-4">
        {modes.map(({ name, icon: Icon }, i) => (
          <Button
            key={name}
            aria-pressed={mode === i}
            variant={mode === i ? "default" : "outline"}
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
