"use client";

import { Star, Calendar, Users, Award, Mic, Heart, Clock, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCounter } from "@/hooks/use-animations";
import type { Statistic } from "@/types";

const statIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  calendar: Calendar,
  users: Users,
  award: Award,
  mic: Mic,
  star: Star,
  heart: Heart,
  clock: Clock,
  leaf: Leaf,
};

interface CounterProps {
  stat: Statistic;
  variant?: "default" | "dark";
}

export function Counter({ stat, variant = "default" }: CounterProps) {
  const counterRef = useCounter(stat.number, 2, stat.suffix ?? "");
  const IconComponent = statIcons[stat.icon] || Star;
  const isDark = variant === "dark";

  return (
    <div className="text-center group px-4">
      <div
        className={cn(
          "w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110",
          isDark ? "bg-white/10" : "bg-primary/10"
        )}
      >
        <IconComponent className="h-8 w-8 text-primary" />
      </div>
      <div className={cn("text-2xl md:text-3xl lg:text-4xl font-bold mb-2 leading-tight", isDark ? "text-white" : "text-secondary")}>
        {stat.displayText ? (
          <span>{stat.displayText}</span>
        ) : (
          <>
            {stat.prefix && <span>{stat.prefix}</span>}
            <span ref={counterRef}>0</span>
          </>
        )}
      </div>
      <p className={cn("text-sm font-medium uppercase tracking-wider leading-snug", isDark ? "text-white/70" : "text-muted-foreground")}>
        {stat.label}
      </p>
    </div>
  );
}
