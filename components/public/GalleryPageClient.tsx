"use client";

import { useState, useCallback } from "react";
import { Breadcrumb } from "@/components/public/Breadcrumb";
import { GalleryGrid } from "@/components/public/GalleryGrid";
import type { GalleryCategory, GalleryAlbum } from "@/types";

interface GalleryPageClientProps {
  categories: GalleryCategory[];
  albums: GalleryAlbum[];
}

export function GalleryPageClient({ categories, albums }: GalleryPageClientProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered = activeCategory === "all"
    ? albums
    : albums.filter((a) => a.categoryId === activeCategory);

  const visible = filtered.slice(0, visibleCount);

  const loadMore = useCallback(() => {
    setVisibleCount((c) => c + 6);
  }, []);

  return (
    <div className="pt-24">
      <div className="bg-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Photo Gallery</h1>
          <p className="text-white/70 text-lg">Browse albums from events and campaigns</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Gallery" }]} />
      </div>

      <div className="container mx-auto px-4 pb-20">
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => { setActiveCategory("all"); setVisibleCount(6); }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === "all" ? "bg-primary text-white" : "bg-muted text-foreground hover:bg-primary/10"
            }`}
          >
            All
          </button>
          {categories.filter((c) => c.slug !== "all").map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setVisibleCount(6); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id ? "bg-primary text-white" : "bg-muted text-foreground hover:bg-primary/10"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <GalleryGrid albums={visible} categories={categories} />

        {visibleCount < filtered.length && (
          <div className="text-center mt-10">
            <button
              onClick={loadMore}
              className="px-8 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors font-medium"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
