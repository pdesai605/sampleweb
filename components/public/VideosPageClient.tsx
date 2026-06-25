"use client";

import { useState } from "react";
import { Breadcrumb } from "@/components/public/Breadcrumb";
import { VideoCard } from "@/components/public/VideoCard";
import type { VideoItem } from "@/types";

export function VideosPageClient({ videos }: { videos: VideoItem[] }) {
  const categories = ["All", ...Array.from(new Set(videos.map((v) => v.category)))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? videos
    : videos.filter((v) => v.category === activeCategory);

  const featured = filtered.filter((v) => v.featured);
  const rest = filtered.filter((v) => !v.featured);

  return (
    <div className="pt-24">
      <div className="bg-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Videos</h1>
          <p className="text-white/70 text-lg">Watch speeches, events and interviews</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Videos" }]} />
      </div>

      <div className="container mx-auto px-4 pb-20">
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat ? "bg-primary text-white" : "bg-muted hover:bg-primary/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {featured.length > 0 && (
          <>
            <h2 className="text-2xl font-bold mb-6 text-secondary">Featured</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {featured.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </div>
  );
}
