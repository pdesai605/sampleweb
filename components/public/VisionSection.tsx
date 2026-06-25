"use client";

import { motion } from "framer-motion";
import { Construction, Users, Trophy, Heart, BookOpen, Activity, Leaf, Smartphone } from "lucide-react";
import { SectionTitle } from "@/components/public/SectionTitle";
import type { VisionData } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  road: Construction,
  users: Users,
  trophy: Trophy,
  heart: Heart,
  book: BookOpen,
  activity: Activity,
  leaf: Leaf,
  smartphone: Smartphone,
};

export function VisionSection({ data }: { data: VisionData }) {
  const cards = [...data.cards].sort((a, b) => a.order - b.order);

  return (
    <section id="vision" className="py-24 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <SectionTitle title={data.title} subtitle={data.subtitle} align="center" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {cards.map((card, i) => {
            const Icon = iconMap[card.icon] || Heart;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-secondary mb-2">{card.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
