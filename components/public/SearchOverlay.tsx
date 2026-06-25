"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, FileText, Video, Mic, Image as ImageIcon, Loader2 } from "lucide-react";
import { useUIStore } from "@/store/ui-store";
import { useDebounce } from "@/hooks/use-scroll";
import { fetchData } from "@/lib/data-client";
import type { NewsArticle, VideoItem, SpeechItem, GalleryAlbum } from "@/types";

interface SearchResult {
  id: string;
  title: string;
  href: string;
  type: "news" | "video" | "speech" | "gallery";
  excerpt?: string;
}

const typeIcons = {
  news: FileText,
  video: Video,
  speech: Mic,
  gallery: ImageIcon,
};

const typeLabels = {
  news: "News",
  video: "Video",
  speech: "Speech",
  gallery: "Gallery",
};

export function SearchOverlay() {
  const { searchOpen, toggleSearch } = useUIStore();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [indexed, setIndexed] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (!searchOpen || indexed.length > 0) return;

    const loadIndex = async () => {
      setLoading(true);
      try {
        const [news, videos, speeches, gallery] = await Promise.all([
          fetchData<NewsArticle[]>("news"),
          fetchData<VideoItem[]>("videos"),
          fetchData<SpeechItem[]>("speeches"),
          fetchData<{ albums: GalleryAlbum[] }>("gallery"),
        ]);

        const results: SearchResult[] = [
          ...news
            .filter((n) => n.published)
            .map((n) => ({
              id: n.id,
              title: n.title,
              href: `/news/${n.slug}`,
              type: "news" as const,
              excerpt: n.excerpt,
            })),
          ...videos.map((v) => ({
            id: v.id,
            title: v.title,
            href: `/videos/${v.slug}`,
            type: "video" as const,
            excerpt: v.description,
          })),
          ...speeches.map((s) => ({
            id: s.id,
            title: s.title,
            href: `/speeches/${s.slug}`,
            type: "speech" as const,
            excerpt: s.description,
          })),
          ...gallery.albums.map((a) => ({
            id: a.id,
            title: a.title,
            href: "/gallery",
            type: "gallery" as const,
          })),
        ];

        setIndexed(results);
      } finally {
        setLoading(false);
      }
    };

    loadIndex();
  }, [searchOpen, indexed.length]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
    }
  }, [searchOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && searchOpen) toggleSearch();
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggleSearch();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [searchOpen, toggleSearch]);

  const results = useMemo(() => {
    if (!debouncedQuery.trim()) return [];
    const q = debouncedQuery.toLowerCase();
    return indexed.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.excerpt?.toLowerCase().includes(q)
    );
  }, [debouncedQuery, indexed]);

  const handleSelect = () => {
    toggleSearch();
    setQuery("");
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-secondary/95 backdrop-blur-md"
        >
          <div className="container mx-auto px-4 pt-24 pb-12 h-full flex flex-col">
            <div className="flex items-center gap-4 mb-8">
              <div className="relative flex-1 max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search news, videos, speeches..."
                  className="w-full pl-12 pr-4 py-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-primary text-lg"
                />
              </div>
              <button
                onClick={toggleSearch}
                aria-label="Close search"
                className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-primary transition-colors shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto max-w-2xl mx-auto w-full">
              {loading && (
                <div className="flex items-center justify-center gap-3 text-white/70 py-12">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Loading search index...
                </div>
              )}

              {!loading && !debouncedQuery.trim() && (
                <p className="text-center text-white/50 py-12">
                  Start typing to search across the site. Press{" "}
                  <kbd className="px-2 py-0.5 rounded bg-white/10 text-xs">Esc</kbd> to close.
                </p>
              )}

              {!loading && debouncedQuery.trim() && results.length === 0 && (
                <p className="text-center text-white/50 py-12">
                  No results found for &ldquo;{debouncedQuery}&rdquo;
                </p>
              )}

              {results.length > 0 && (
                <ul className="space-y-2">
                  {results.map((result, index) => {
                    const Icon = typeIcons[result.type];
                    return (
                      <motion.li
                        key={result.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.03 }}
                      >
                        <Link
                          href={result.href}
                          onClick={handleSelect}
                          className="flex items-start gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group"
                        >
                          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs text-primary font-medium uppercase">
                                {typeLabels[result.type]}
                              </span>
                            </div>
                            <p className="font-medium text-white group-hover:text-primary transition-colors">
                              {result.title}
                            </p>
                            {result.excerpt && (
                              <p className="text-sm text-white/50 line-clamp-2 mt-1">{result.excerpt}</p>
                            )}
                          </div>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              )}
            </div>

            <p className="text-center text-white/30 text-xs mt-6">
              <kbd className="px-1.5 py-0.5 rounded bg-white/10">Ctrl</kbd> +{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/10">K</kbd> to toggle search
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
