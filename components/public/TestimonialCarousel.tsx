"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
  autoPlayInterval?: number;
}

export function TestimonialCarousel({ testimonials, autoPlayInterval = 5000 }: TestimonialCarouselProps) {
  const sorted = [...testimonials].sort((a, b) => a.order - b.order);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index: number, dir?: number) => {
      setDirection(dir ?? (index > current ? 1 : -1));
      setCurrent((index + sorted.length) % sorted.length);
    },
    [current, sorted.length]
  );

  const next = useCallback(() => goTo(current + 1, 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1, -1), [current, goTo]);

  useEffect(() => {
    if (sorted.length <= 1) return;
    const timer = setInterval(next, autoPlayInterval);
    return () => clearInterval(timer);
  }, [next, autoPlayInterval, sorted.length]);

  if (sorted.length === 0) return null;

  const slide = sorted[current];

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <div className="relative max-w-4xl mx-auto mt-10">
      <div className="relative overflow-hidden rounded-2xl bg-muted/50 border border-border p-8 md:p-12 min-h-[320px]">
        <Quote className="absolute top-6 left-6 h-10 w-10 text-primary/20" />

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={slide.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative w-20 h-20 rounded-full overflow-hidden mb-6 ring-4 ring-primary/20">
              <Image src={slide.image} alt={slide.author} fill sizes="80px" className="object-cover" />
            </div>

            <blockquote className="text-lg md:text-xl text-secondary leading-relaxed italic max-w-2xl">
              &ldquo;{slide.quote}&rdquo;
            </blockquote>

            <footer className="mt-6">
              <cite className="not-italic font-bold text-secondary">{slide.author}</cite>
              <p className="text-sm text-primary font-medium mt-1">{slide.role}</p>
            </footer>
          </motion.div>
        </AnimatePresence>
      </div>

      {sorted.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center hover:bg-primary transition-colors duration-300 shadow-lg"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center hover:bg-primary transition-colors duration-300 shadow-lg"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="flex justify-center gap-2 mt-6">
            {sorted.map((item, index) => (
              <button
                key={item.id}
                onClick={() => goTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all duration-300",
                  index === current ? "bg-primary w-8" : "bg-border hover:bg-primary/50"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
