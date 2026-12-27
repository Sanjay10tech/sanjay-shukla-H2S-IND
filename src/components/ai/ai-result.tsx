'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

interface AIResultProps {
  content: string;
  onReset?: () => void;
  onSave?: () => Promise<boolean>;
}

function formatLine(line: string, index: number) {
  const value = line.trim();
  if (!value) return <div key={`blank-${index}`} className="h-2" />;
  const boldParts = value
    .replace(/^[-*]\s+/, '')
    .split(/(\*\*.*?\*\*)/g)
    .map((part, partIndex) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={partIndex} className="font-bold text-foreground">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <span key={partIndex}>{part}</span>
      )
    );
  if (value.startsWith('### '))
    return (
      <h3 key={index} className="mb-2 mt-6 text-lg font-extrabold text-foreground">
        {value.slice(4)}
      </h3>
    );
  if (value.startsWith('## '))
    return (
      <h2
        key={index}
        className="mb-3 mt-8 border-b border-border pb-2 text-xl font-extrabold text-foreground"
      >
        {value.slice(3)}
      </h2>
    );
  if (value.startsWith('# '))
    return (
      <h1 key={index} className="mb-3 mt-5 text-2xl font-extrabold tracking-tight text-foreground">
        {value.slice(2)}
      </h1>
    );
  if (/^[-*]\s+/.test(value))
    return (
      <li key={index} className="ml-5 list-disc pl-1 leading-7 text-muted-foreground">
        {boldParts}
      </li>
    );
  return (
    <p key={index} className="my-1 leading-7 text-muted-foreground">
      {boldParts}
    </p>
  );
}

export function AIResult({ content, onReset, onSave }: AIResultProps) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      toast.success('Copied to clipboard');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Clipboard access is unavailable in this browser.');
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([content], { type: 'text/markdown' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'culturelens-result.md';
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success('Downloaded as Markdown');
  }
  async function save() {
    if (!onSave || saving || saved) return;
    setSaving(true);
    try {
      const success = await onSave();
      if (success) setSaved(true);
    } catch {
      toast.error('Could not save this response. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-8 overflow-hidden rounded-[24px] border border-primary/10 bg-white shadow-[0_18px_50px_rgb(7_26_23_/_6%)]"
      aria-label="AI generated response"
    >
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-[#f5f6f2] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary text-white">
            <Sparkles size={14} />
          </span>
          <span className="text-xs font-extrabold uppercase tracking-[.12em] text-foreground">
            CultureLens insight
          </span>
        </div>
        <div className="flex items-center gap-1">
          {onSave && (
            <Button
              aria-label={saved ? 'Saved to favorites' : 'Save to favorites'}
              variant="ghost"
              size="sm"
              onClick={() => void save()}
              disabled={saving || saved}
              className="h-9 gap-1.5 rounded-full px-3 text-xs"
            >
              {' '}
              <Heart className={saved ? 'fill-[#bd6b61] text-[#bd6b61]' : ''} size={14} />
              {saved ? 'Saved' : saving ? 'Saving…' : 'Save'}
            </Button>
          )}
          <Button
            aria-label="Copy to clipboard"
            variant="ghost"
            size="sm"
            onClick={() => void copy()}
            className="h-9 gap-1.5 rounded-full px-3 text-xs"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
          <Button
            aria-label="Download as markdown"
            variant="ghost"
            size="sm"
            onClick={download}
            className="h-9 gap-1.5 rounded-full px-3 text-xs"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Download</span>
          </Button>
          {onReset && (
            <Button
              aria-label="Start a new query"
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="h-9 gap-1.5 rounded-full px-3 text-xs"
            >
              <RotateCcw size={14} />
              <span className="hidden sm:inline">New</span>
            </Button>
          )}
        </div>
      </header>
      <div className="max-h-[70vh] overflow-y-auto px-5 py-5 sm:px-8 sm:py-7">
        <div className="max-w-none text-sm">{content.split('\n').map(formatLine)}</div>
      </div>
    </motion.section>
  );
}
