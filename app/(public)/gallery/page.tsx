import { readData } from "@/lib/data-server";
import { GalleryPageClient } from "@/components/public/GalleryPageClient";
import type { GalleryCategory, GalleryAlbum } from "@/types";

export const metadata = {
  title: "Photo Gallery | Official Website",
  description: "Browse photo albums and event galleries.",
};

interface GalleryData {
  categories: GalleryCategory[];
  albums: GalleryAlbum[];
}

export default async function GalleryPage() {
  const gallery = await readData<GalleryData>("gallery");
  const albums = [...gallery.albums].sort((a, b) => a.order - b.order);

  return <GalleryPageClient categories={gallery.categories} albums={albums} />;
}
