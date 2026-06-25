"use client";

import { useState } from "react";
import { Breadcrumb } from "@/components/public/Breadcrumb";
import { NewsCard } from "@/components/public/NewsCard";
import { Pagination } from "@/components/public/Pagination";
import type { NewsArticle } from "@/types";

const ITEMS_PER_PAGE = 6;

export function NewsPageClient({ articles }: { articles: NewsArticle[] }) {
  const categories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = activeCategory === "All"
    ? articles
    : articles.filter((a) => a.category === activeCategory);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="pt-24">
      <div className="bg-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Updates</h1>
          <p className="text-white/70 text-lg">Latest announcements and media coverage</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "News" }]} />
      </div>

      <div className="container mx-auto px-4 pb-20">
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setCurrentPage(1); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat ? "bg-primary text-white" : "bg-muted hover:bg-primary/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>

        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      </div>
    </div>
  );
}
