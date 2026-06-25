"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/public/SectionTitle";
import type { SportsComplexData } from "@/types";

export function SportsComplexSection({ data }: { data: SportsComplexData }) {
  return (
    <section id="odeon" className="py-24 md:py-28 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image src={data.image} alt={data.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-secondary/40 to-transparent" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionTitle title={data.title} subtitle={data.subtitle} align="left" />
            <p className="text-muted-foreground mt-6 leading-relaxed text-lg">{data.content}</p>
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {data.highlights.map((h) => (
                <div key={h.id} className="p-4 rounded-lg border border-border bg-card">
                  <h4 className="font-semibold text-secondary text-sm mb-1">{h.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{h.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
