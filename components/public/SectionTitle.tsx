import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  href?: string;
  align?: "left" | "center" | "right";
  variant?: "light" | "dark";
}

export function SectionTitle({ title, subtitle, href, align = "center", variant = "light" }: SectionTitleProps) {
  const alignment = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  }[align];

  return (
    <div className={cn("flex flex-col gap-3", alignment)}>
      <div className="flex items-center gap-4">
        {align !== "right" && (
          <span className="hidden sm:block h-px w-12 bg-primary" aria-hidden />
        )}
        <h2 className={cn("text-3xl md:text-4xl font-bold uppercase tracking-wide", variant === "dark" ? "text-white" : "text-secondary")}>
          {title}
        </h2>
        {align !== "left" && (
          <span className="hidden sm:block h-px w-12 bg-primary" aria-hidden />
        )}
      </div>

      {subtitle && (
        <p className={cn("text-lg max-w-2xl", variant === "dark" ? "text-white/70" : "text-muted-foreground")}>{subtitle}</p>
      )}

      {href && (
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider hover:gap-3 transition-all duration-300 mt-1"
        >
          View More
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
