"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import type { TimelineItem } from "@/types";

gsap.registerPlugin(ScrollTrigger);

interface TimelineProps {
  items: TimelineItem[];
  compact?: boolean;
}

export function Timeline({ items, compact = false }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sorted = [...items].sort((a, b) => a.order - b.order);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const entries = container.querySelectorAll("[data-timeline-item]");

    entries.forEach((entry, index) => {
      gsap.fromTo(
        entry,
        { opacity: 0, x: index % 2 === 0 ? -60 : 60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: entry,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (container.contains(trigger.trigger as Node)) {
          trigger.kill();
        }
      });
    };
  }, [sorted]);

  return (
    <div ref={containerRef} className="relative mt-12">
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/30 md:-translate-x-px" />

      <div className="space-y-12">
        {sorted.map((item, index) => (
          <div
            key={item.id}
            data-timeline-item
            className={cn(
              "relative flex flex-col md:flex-row gap-6 md:gap-10",
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            )}
          >
            <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 z-10 mt-6" />

            <div className={cn("md:w-1/2 pl-12 md:pl-0", index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12")}>
              <span className="inline-block px-4 py-1 bg-primary text-white text-sm font-bold rounded-full mb-3">
                {item.year}
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-secondary mb-2">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {compact ? item.shortDescription : item.description}
              </p>
            </div>

            {!compact && (
              <div className={cn("md:w-1/2 pl-12 md:pl-0", index % 2 === 0 ? "md:pl-12" : "md:pr-12")}>
                <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg group">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
