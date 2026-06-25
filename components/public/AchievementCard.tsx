"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Achievement } from "@/types";

interface AchievementCardProps {
  achievement: Achievement;
  reverse?: boolean;
}

export function AchievementCard({ achievement, reverse = false }: AchievementCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={cn(
        "flex flex-col lg:flex-row gap-8 lg:gap-12 items-center mb-16 last:mb-0",
        reverse && "lg:flex-row-reverse"
      )}
    >
      <div className="lg:w-1/2 w-full group">
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
          <Image
            src={achievement.image}
            alt={achievement.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-lg" />
        </div>
      </div>

      <div className="lg:w-1/2 w-full">
        {achievement.featured && (
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full mb-4">
            Featured
          </span>
        )}
        <p className="text-primary font-semibold uppercase tracking-wider text-sm mb-2">
          {achievement.subtitle}
        </p>
        <h3 className="text-3xl font-bold text-secondary mb-4">{achievement.title}</h3>
        <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
      </div>
    </motion.div>
  );
}
