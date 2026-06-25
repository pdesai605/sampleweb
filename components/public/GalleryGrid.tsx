"use client";

import { useState, useMemo, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Images } from "lucide-react";
import { cn } from "@/lib/utils";
import { Lightbox, type LightboxImage } from "@/components/public/Lightbox";
import type { GalleryAlbum, GalleryCategory } from "@/types";

interface GalleryGridProps {
  albums: GalleryAlbum[];
  categories: GalleryCategory[];
  limit?: number;
  showFilters?: boolean;
}

export function GalleryGrid({ albums, categories, limit, showFilters = false }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[]>([]);

  const filtered = useMemo(() => {
    const list =
      activeCategory === "all"
        ? albums
        : albums.filter((a) => a.categoryId === activeCategory);
    return limit ? list.slice(0, limit) : list;
  }, [albums, activeCategory, limit]);

  const openAlbum = useCallback((album: GalleryAlbum, imageIndex = 0) => {
    const images: LightboxImage[] = album.images
      .sort((a, b) => a.order - b.order)
      .map((img) => ({
        src: img.src,
        alt: img.alt,
        caption: img.caption ?? album.title,
      }));
    setLightboxImages(images);
    setLightboxIndex(imageIndex);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  return (
    <>
      {showFilters && (
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveCategory("all")}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
              activeCategory === "all"
                ? "bg-primary text-white"
                : "bg-muted text-foreground hover:bg-primary/10"
            )}
          >
            All
          </button>
          {categories
            .filter((c) => c.slug !== "all")
            .map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === cat.id
                    ? "bg-primary text-white"
                    : "bg-muted text-foreground hover:bg-primary/10"
                )}
              >
                {cat.name}
              </button>
            ))}
        </div>
      )}

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {filtered.map((album, index) => (
          <motion.button
            key={album.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            onClick={() => openAlbum(album)}
            className="relative w-full break-inside-avoid rounded-lg overflow-hidden group cursor-pointer text-left"
          >
            <div
              className={cn(
                "relative w-full overflow-hidden",
                index % 3 === 0 ? "aspect-[4/5]" : index % 3 === 1 ? "aspect-square" : "aspect-[3/4]"
              )}
            >
              <Image
                src={album.coverImage}
                alt={album.title}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <div className="flex items-center gap-2 text-primary text-xs font-medium mb-1">
                  <Images className="h-3.5 w-3.5" />
                  {album.images.length} photos
                </div>
                <h3 className="font-semibold text-sm md:text-base">{album.title}</h3>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-12">No albums found in this category.</p>
      )}

      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        open={lightboxOpen}
        onClose={closeLightbox}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
