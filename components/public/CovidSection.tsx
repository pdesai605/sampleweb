"use client";

import { motion } from "framer-motion";
import { Phone, Heart, Package, Shield, Home } from "lucide-react";
import { SectionTitle } from "@/components/public/SectionTitle";
import type { CovidData } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  phone: Phone,
  heart: Heart,
  package: Package,
  shield: Shield,
  home: Home,
};

export function CovidSection({ data }: { data: CovidData }) {
  const activities = [...data.activities].sort((a, b) => a.order - b.order);

  return (
    <section id="covid" className="py-24 md:py-28 bg-secondary text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_30%_50%,#E8750A_0%,transparent_50%)]" />
      <div className="container mx-auto px-4 relative">
        <SectionTitle title={data.title} subtitle={data.subtitle} align="center" variant="dark" />
        <p className="text-white/75 text-center max-w-3xl mx-auto mt-8 text-lg leading-relaxed">{data.content}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {activities.map((item, i) => {
            const Icon = iconMap[item.icon] || Heart;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
