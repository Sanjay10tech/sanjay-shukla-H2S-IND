'use client';

import { motion } from 'framer-motion';
import { Copy, Check, RotateCcw, Heart, Download } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

interface AIResultProps {
  content: string;
  onReset?: () => void;
  onSave?: () => Promise<boolean>;
}

export function AIResult({ content, onReset, onSave }: AIResultProps) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'culturelens-result.md';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Downloaded as markdown');
  };

  const handleSave = async () => {
    if (!onSave || saving || saved) return;
    setSaving(true);
    const success = await onSave();
    if (success) setSaved(true);
    setSaving(false);
  };

  const renderMarkdown = (text: string) => {
    return text
      .replace(/^### (.+)$/gm, '<h3 class="mt-6 mb-2 text-lg font-semibold text-foreground">$1</h3>')
      .replace(/^## (.+)$/gm, '<h2 class="mt-8 mb-3 text-xl font-bold text-foreground border-b border-border/40 pb-2">$1</h2>')
      .replace(/^\*\*(.+?)\*\*/gm, '<strong class="font-semibold text-foreground">$1</strong>')
      .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
      .replace(/^- (.+)$/gm, '<li class="ml-4 text-muted-foreground">• $1</li>')
      .replace(/\n\n/g, '<br/><br/>')
      .replace(/\n/g, '<br/>');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mt-8 overflow-hidden rounded-2xl border border-border/60 bg-card"
      role="region"
      aria-label="AI generated response"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/40 bg-muted/30 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
          <span className="text-sm font-medium text-muted-foreground">AI Response</span>
        </div>
        <div className="flex items-center gap-1">
          {onSave && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSave}
              disabled={saving || saved}
              className="h-8 gap-1.5 text-xs"
              aria-label={saved ? 'Saved to favorites' : 'Save to favorites'}
            >
              <Heart className={`h-3.5 w-3.5 transition-colors ${saved ? 'fill-red-500 text-red-500' : ''}`} />
              {saved ? 'Saved' : saving ? '...' : 'Save'}
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="h-8 gap-1.5 text-xs"
            aria-label="Copy to clipboard"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDownload}
            className="h-8 gap-1.5 text-xs"
            aria-label="Download as markdown"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Download</span>
          </Button>
          {onReset && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="h-8 gap-1.5 text-xs"
              aria-label="Start a new query"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="max-h-[70vh] overflow-y-auto px-5 py-5 sm:px-6"
      >
        <div
          className="prose-sm max-w-none text-sm leading-relaxed text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
        />
      </motion.div>
    </motion.div>
  );
}
