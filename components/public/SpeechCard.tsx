"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Mic } from "lucide-react";
import { formatDate, truncate } from "@/lib/utils";
import type { SpeechItem } from "@/types";

interface SpeechCardProps {
  speech: SpeechItem;
}

export function SpeechCard({ speech }: SpeechCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col sm:flex-row gap-5 rounded-lg overflow-hidden bg-card border border-border p-4 shadow-sm hover:shadow-xl transition-shadow duration-300"
    >
      <Link href={`/speeches/${speech.slug}`} className="relative shrink-0 w-full sm:w-48 aspect-[4/3] rounded-md overflow-hidden">
        <Image
          src={speech.thumbnail}
          alt={speech.title}
          fill
          sizes="192px"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-secondary/20 group-hover:bg-secondary/40 transition-colors duration-300" />
        {speech.featured && (
          <span className="absolute top-2 left-2 px-2 py-0.5 bg-primary text-white text-[10px] font-bold uppercase rounded">
            Featured
          </span>
        )}
      </Link>

      <div className="flex flex-col justify-center flex-1 min-w-0">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <Calendar className="h-3.5 w-3.5 text-primary" />
          <time dateTime={speech.date}>{formatDate(speech.date)}</time>
        </div>

        <Link href={`/speeches/${speech.slug}`}>
          <h3 className="text-lg font-bold text-secondary group-hover:text-primary transition-colors duration-300 line-clamp-2 flex items-start gap-2">
            <Mic className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            {speech.title}
          </h3>
        </Link>

        <p className="text-sm text-muted-foreground mt-2 line-clamp-3 leading-relaxed">
          {truncate(speech.description, 160)}
        </p>
      </div>
    </motion.article>
  );
}
