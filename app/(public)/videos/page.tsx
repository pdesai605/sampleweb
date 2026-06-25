import { readData } from "@/lib/data-server";
import { VideosPageClient } from "@/components/public/VideosPageClient";
import type { VideoItem } from "@/types";

export const metadata = {
  title: "Videos | Official Website",
  description: "Watch latest videos, speeches and event coverage.",
};

export default async function VideosPage() {
  const videos = await readData<VideoItem[]>("videos");
  const sorted = [...videos].sort((a, b) => a.order - b.order);
  return <VideosPageClient videos={sorted} />;
}
