"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { Breadcrumb } from "@/components/public/Breadcrumb";
import { fetchData } from "@/lib/data-client";
import type { NewsArticle, VideoItem, SpeechItem } from "@/types";
import Link from "next/link";
import { Search } from "lucide-react";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<{ type: string; title: string; href: string; excerpt?: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) { setLoading(false); return; }

    async function search() {
      setLoading(true);
      const [news, videos, speeches] = await Promise.all([
        fetchData<NewsArticle[]>("news"),
        fetchData<VideoItem[]>("videos"),
        fetchData<SpeechItem[]>("speeches"),
      ]);

      const q = query.toLowerCase();
      const all = [
        ...news.filter((n) => n.published).map((n) => ({
          type: "News", title: n.title, href: `/news/${n.slug}`, excerpt: n.excerpt,
        })),
        ...videos.map((v) => ({
          type: "Video", title: v.title, href: "/videos", excerpt: v.description,
        })),
        ...speeches.map((s) => ({
          type: "Speech", title: s.title, href: `/speeches/${s.slug}`, excerpt: s.description,
        })),
      ].filter((item) =>
        item.title.toLowerCase().includes(q) ||
        (item.excerpt && item.excerpt.toLowerCase().includes(q))
      );

      setResults(all);
      setLoading(false);
    }

    search();
  }, [query]);

  return (
    <div className="pt-24">
      <div className="bg-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Search Results</h1>
          {query && <p className="text-white/70">Results for &ldquo;{query}&rdquo;</p>}
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      </div>

      <div className="container mx-auto px-4 pb-20 max-w-3xl">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-16">
            <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No results found{query ? ` for "${query}"` : ""}.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {results.map((result, i) => (
              <Link
                key={i}
                href={result.href}
                className="block p-6 bg-card border border-border rounded-lg hover:shadow-md transition-shadow"
              >
                <span className="text-xs bg-primary text-white px-2 py-1 rounded">{result.type}</span>
                <h3 className="font-semibold text-lg mt-2 hover:text-primary transition-colors">{result.title}</h3>
                {result.excerpt && <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{result.excerpt}</p>}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="pt-24 container mx-auto px-4 py-20 text-center">Loading...</div>}>
      <SearchResults />
    </Suspense>
  );
}
