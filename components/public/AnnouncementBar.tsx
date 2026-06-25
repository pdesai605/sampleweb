"use client";

import Link from "next/link";
import { Megaphone } from "lucide-react";
import type { Announcement } from "@/types";

export function AnnouncementBar({ announcements }: { announcements: Announcement[] }) {
  const active = announcements.filter((a) => a.active).sort((a, b) => a.order - b.order)[0];
  if (!active) return null;

  return (
    <div className="bg-primary text-white py-2.5">
      <div className="container mx-auto px-4 flex items-center justify-center gap-3 text-sm">
        <Megaphone className="h-4 w-4 shrink-0" />
        <span className="font-medium">{active.title}:</span>
        <span className="text-white/90">{active.message}</span>
        {active.link && (
          <Link href={active.link} className="underline underline-offset-2 font-semibold hover:text-white/80 ml-1">
            Learn more
          </Link>
        )}
      </div>
    </div>
  );
}
