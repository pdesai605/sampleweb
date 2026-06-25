"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { SectionTitle } from "@/components/public/SectionTitle";
import { formatDate } from "@/lib/utils";
import type { EventItem } from "@/types";

export function CommunityEventsSection({ events }: { events: EventItem[] }) {
  const featured = events.filter((e) => e.featured).slice(0, 8);

  return (
    <section id="events" className="py-24 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <SectionTitle title="Community Events" subtitle="Festivals, programmes and citizen gatherings across Ghatkopar" align="center" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {featured.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="group rounded-xl overflow-hidden bg-card border border-border hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={event.thumbnail} alt={event.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-secondary group-hover:text-primary transition-colors">{event.title}</h3>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(event.date)}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
