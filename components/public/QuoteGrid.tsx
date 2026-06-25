"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import type { Quote as QuoteType } from "@/types";

interface QuoteGridProps {
  quotes: QuoteType[];
}

export function QuoteGrid({ quotes }: QuoteGridProps) {
  const sorted = [...quotes].sort((a, b) => a.order - b.order);

  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sorted.map((quote, index) => (
            <motion.blockquote
              key={quote.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative rounded-lg overflow-hidden group min-h-[280px]"
            >
              <Image
                src={quote.image}
                alt={quote.author ?? "Quote background"}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-secondary/30" />

              <div className="relative h-full flex flex-col justify-end p-6 text-white">
                <Quote className="h-8 w-8 text-primary mb-3 opacity-80" />
                <p className="text-lg font-medium leading-relaxed italic">&ldquo;{quote.text}&rdquo;</p>
                {quote.author && (
                  <footer className="mt-4 text-sm text-primary font-semibold uppercase tracking-wider">
                    — {quote.author}
                  </footer>
                )}
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
