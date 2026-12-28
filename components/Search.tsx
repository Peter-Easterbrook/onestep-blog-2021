'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { SearchEntry } from '@/app/search-index.json/route';

/** Every word must match somewhere; title matches rank first. */
function search(entries: SearchEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return entries.slice(0, 5);
  return entries
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const category = entry.category.toLowerCase();
      const rest = `${entry.excerpt} ${entry.headings}`.toLowerCase();
      let score = 0;
      for (const word of words) {
        if (title.includes(word)) score += 3;
        else if (category.includes(word)) score += 2;
        else if (rest.includes(word)) score += 1;
        else return { entry, score: 0 };
      }
      return { entry, score };
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.entry);
}

export default function Search() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const open = useCallback(async () => {
    if (dialog.current?.open) return;
    setQuery('');
    setActive(0);
    setFailed(false);
    dialog.current?.showModal();
    try {
      const res = await fetch('/search-index.json');
      if (!res.ok) throw new Error(String(res.status));
      setEntries(await res.json());
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        open();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const results = entries ? search(entries, query) : [];

  function go(slug: string) {
    dialog.current?.close();
    router.push(`/blog/${slug}`);
  }

  function onInputKey(event: React.KeyboardEvent) {
    if (!results.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = (active + step + results.length) % results.length;
      setActive(next);
      document.getElementById(`search-option-${next}`)?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter') {
      event.preventDefault();
      go(results[active].slug);
    }
  }

  const status = failed
    ? 'Search could not load. Close this and try again.'
    : !entries
      ? 'Loading posts…'
      : !query.trim()
        ? 'Latest posts'
        : results.length
          ? `${results.length} ${results.length === 1 ? 'post' : 'posts'} found`
          : `Nothing matches “${query.trim()}”. Try a topic, such as Python.`;

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Search posts"
        aria-keyshortcuts="Control+K Meta+K"
        className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-full text-lg hover:bg-white/15 md:border md:border-white/45 md:px-4"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 5 5" />
        </svg>
        <span className="max-md:hidden">Search</span>
        <kbd className="font-sans text-sm text-white/80 max-md:hidden">Ctrl K</kbd>
      </button>

      <dialog
        ref={dialog}
        className="search-dialog"
        aria-label="Search posts"
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        <div className="flex items-center gap-2 border-b border-ink/20 p-3">
          <input
            id="search-input"
            type="text"
            role="combobox"
            aria-label="Search posts"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={results.length ? `search-option-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
            autoFocus
            placeholder="Title, topic or heading"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            className="h-11 min-w-0 flex-1 bg-transparent px-2 text-lg outline-none placeholder:text-ink-soft"
          />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="h-11 rounded px-3 text-ink-soft hover:bg-ink/10"
          >
            Close
          </button>
        </div>
        <p role="status" className="px-5 pt-4 text-ink-soft">
          {status}
        </p>
        <ul id="search-results" role="listbox" aria-label="Posts" className="overflow-y-auto p-2">
          {results.map((entry, index) => (
            <li
              key={entry.slug}
              id={`search-option-${index}`}
              role="option"
              aria-selected={index === active}
              onMouseMove={() => setActive(index)}
              onClick={() => go(entry.slug)}
              className="cursor-pointer rounded px-3 py-3 aria-selected:bg-ink/10"
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-display text-lg font-semibold">{entry.title}</span>
                <span className="shrink-0 text-ink-soft">{entry.category}</span>
              </span>
              <span className="line-clamp-1 text-ink-soft">{entry.excerpt}</span>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
