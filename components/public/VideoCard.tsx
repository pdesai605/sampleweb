"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VideoItem } from "@/types";

interface VideoCardProps {
  video: VideoItem;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group rounded-lg overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl transition-shadow duration-300"
    >
      <Link href={`/videos/${video.slug}`} className="block">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-secondary/30 group-hover:bg-secondary/50 transition-colors duration-300" />

          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-lg group-hover:bg-primary transition-colors duration-300"
            >
              <Play className="h-7 w-7 ml-1 fill-current" />
            </motion.div>
          </div>

          <span className="absolute bottom-3 right-3 px-2 py-1 bg-secondary/90 text-white text-xs font-medium rounded">
            {video.duration}
          </span>

          {video.featured && (
            <span className="absolute top-3 left-3 px-2 py-1 bg-primary text-white text-xs font-semibold uppercase rounded">
              Featured
            </span>
          )}
        </div>

        <div className="p-4">
          <span className="text-xs text-primary font-medium uppercase tracking-wider">{video.category}</span>
          <h3 className="font-semibold text-secondary mt-1 line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {video.title}
          </h3>
          <p className={cn("text-sm text-muted-foreground mt-2 line-clamp-2")}>{video.description}</p>
        </div>
      </Link>
    </motion.article>
  );
}
