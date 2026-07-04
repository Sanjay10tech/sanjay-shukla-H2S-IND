'use client';

import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Clock, TrendingUp } from 'lucide-react';

interface SearchSuggestionsProps {
  query: string;
  onSelect: (suggestion: string) => void;
  isVisible: boolean;
  onClose: () => void;
}

const trendingSuggestions = [
  'Japanese tea ceremony',
  'Diwali traditions in India',
  'Nordic mythology',
  'Moroccan cuisine',
  'Korean etiquette',
  'Ancient Egyptian heritage',
  'Brazilian carnival culture',
  'Thai street food',
];

const recentSearches = [
  'Italian Renaissance art',
  'Mexican Day of the Dead',
  'Balinese temple rituals',
];

export function SearchSuggestions({ query, onSelect, isVisible, onClose }: SearchSuggestionsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const filteredSuggestions = query.length > 0
    ? trendingSuggestions.filter((s) =>
        s.toLowerCase().includes(query.toLowerCase())
      )
    : trendingSuggestions;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.15 }}
          className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-xl"
          role="listbox"
          aria-label="Search suggestions"
        >
          {/* Recent Searches */}
          {query.length === 0 && recentSearches.length > 0 && (
            <div className="border-b border-border/40 px-4 py-3">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Clock className="h-3 w-3" />
                Recent
              </p>
              <div className="mt-2 space-y-1">
                {recentSearches.map((item) => (
                  <button
                    key={item}
                    onClick={() => onSelect(item)}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-foreground transition-colors hover:bg-accent"
                    role="option"
                    aria-selected={false}
                  >
                    <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Trending / Filtered Suggestions */}
          <div className="px-4 py-3">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {query.length > 0 ? (
                <><Search className="h-3 w-3" /> Suggestions</>
              ) : (
                <><TrendingUp className="h-3 w-3" /> Trending</>
              )}
            </p>
            <div className="mt-2 space-y-1">
              {filteredSuggestions.slice(0, 5).map((item) => (
                <button
                  key={item}
                  onClick={() => onSelect(item)}
                  className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-foreground transition-colors hover:bg-accent"
                  role="option"
                  aria-selected={false}
                >
                  <Search className="h-3.5 w-3.5 text-muted-foreground" />
                  <span dangerouslySetInnerHTML={{
                    __html: query.length > 0
                      ? item.replace(new RegExp(`(${query})`, 'gi'), '<mark class="bg-primary/20 text-primary rounded px-0.5">$1</mark>')
                      : item,
                  }} />
                </button>
              ))}
              {filteredSuggestions.length === 0 && (
                <p className="py-2 text-center text-sm text-muted-foreground">No suggestions found</p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
