"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Construction, Droplets, Lightbulb, Leaf, GraduationCap, Building2, Heart, Trophy, Sparkles, Star } from "lucide-react";
import { SectionTitle } from "@/components/public/SectionTitle";
import type { DevelopmentWork } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  road: Construction,
  droplets: Droplets,
  lightbulb: Lightbulb,
  leaf: Leaf,
  school: GraduationCap,
  building: Building2,
  heart: Heart,
  trophy: Trophy,
  sparkles: Sparkles,
};

export function DevelopmentWorksSection({ works }: { works: DevelopmentWork[] }) {
  const sorted = [...works].sort((a, b) => a.order - b.order);

  return (
    <section id="development" className="py-24 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Development Works"
          subtitle="Infrastructure and civic improvements across Ward No. 131"
          align="center"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {sorted.map((work, i) => {
            const Icon = iconMap[work.icon] || Star;
            return (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={work.image} alt={work.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-white font-semibold text-lg">{work.title}</h3>
                  </div>
                </div>
                <p className="p-5 text-muted-foreground text-sm leading-relaxed">{work.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
