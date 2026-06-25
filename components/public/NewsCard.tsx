"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn, formatDate, truncate } from "@/lib/utils";
import type { NewsArticle } from "@/types";

interface NewsCardProps {
  article: NewsArticle;
  variant?: "default" | "featured";
}

export function NewsCard({ article, variant = "default" }: NewsCardProps) {
  const isFeatured = variant === "featured" || article.featured;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group rounded-lg overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl transition-shadow duration-300",
        isFeatured && "md:col-span-2 md:grid md:grid-cols-2"
      )}
    >
      <Link href={`/news/${article.slug}`} className="block">
        <div className={cn("relative overflow-hidden", isFeatured ? "aspect-[16/10] md:aspect-auto md:h-full min-h-[220px]" : "aspect-[16/10]")}>
          <Image
            src={article.thumbnail}
            alt={article.title}
            fill
            sizes={isFeatured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="absolute top-4 left-4 px-3 py-1 bg-primary text-white text-xs font-semibold uppercase tracking-wider rounded-full">
            {article.category}
          </span>
        </div>

        <div className="p-5">
          <time dateTime={article.date} className="text-xs text-primary font-medium uppercase tracking-wider">
            {formatDate(article.date)}
          </time>
          <h3
            className={cn(
              "font-bold text-secondary mt-2 mb-3 group-hover:text-primary transition-colors duration-300",
              isFeatured ? "text-2xl" : "text-lg line-clamp-2"
            )}
          >
            {article.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
            {truncate(article.excerpt, isFeatured ? 200 : 120)}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
