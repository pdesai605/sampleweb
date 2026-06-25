"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { socialIconMap } from "@/lib/social-icons";
import type { HeroData, SocialLink } from "@/types";

interface HeroProps {
  data: HeroData;
}

function FloatingParticles({ enabled }: { enabled: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: { x: number; y: number; size: number; speedY: number; opacity: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const init = () => {
      particles.length = 0;
      const count = Math.floor((canvas.width * canvas.height) / 12000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speedY: Math.random() * 0.5 + 0.2,
          opacity: Math.random() * 0.5 + 0.2,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 117, 10, ${p.opacity})`;
        ctx.fill();

        p.y -= p.speedY;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
      });
      animationId = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    window.addEventListener("resize", () => {
      resize();
      init();
    });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[2]" />;
}

export function Hero({ data }: HeroProps) {
  const slides = [...data.slides].sort((a, b) => a.order - b.order);
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide, slides.length]);

  const heightClass = {
    full: "min-h-screen",
    large: "min-h-[85vh]",
    medium: "min-h-[70vh]",
  }[data.height];

  const slideVariants = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
    slide: {
      initial: { opacity: 0, x: 100 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -100 },
    },
    zoom: {
      initial: { opacity: 0, scale: 1.1 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
    },
  }[data.animation];

  const activeSlide = slides[current];

  return (
    <section className={cn("relative flex items-center justify-center overflow-hidden", heightClass)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide.id}
          initial={slideVariants.initial}
          animate={slideVariants.animate}
          exit={slideVariants.exit}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={activeSlide.image}
            alt={activeSlide.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div
        className="absolute inset-0 bg-secondary z-[1]"
        style={{ opacity: data.overlayOpacity }}
      />

      <FloatingParticles enabled={data.particlesEnabled} />

      <div className="relative z-10 container mx-auto px-4 text-center text-white pt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-primary font-semibold uppercase tracking-[0.3em] text-sm mb-4"
        >
          {data.subheadline}
        </motion.p>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id + "-content"}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
              {activeSlide.title}
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8">
              {activeSlide.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
              {activeSlide.ctaPrimary && (
                <Button asChild size="lg">
                  <Link href={activeSlide.ctaPrimary.href}>{activeSlide.ctaPrimary.label}</Link>
                </Button>
              )}
              {activeSlide.ctaSecondary && (
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-secondary">
                  <Link href={activeSlide.ctaSecondary.href}>{activeSlide.ctaSecondary.label}</Link>
                </Button>
              )}
              {activeSlide.ctaTertiary && (
                <Button asChild variant="secondary" size="lg" className="bg-white/15 text-white hover:bg-white/25 border-0">
                  <Link href={activeSlide.ctaTertiary.href}>{activeSlide.ctaTertiary.label}</Link>
                </Button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-3">
          {data.socialLinks.map((link: SocialLink) => {
            const Icon = socialIconMap[link.icon] || Mail;
            return (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.platform}
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors duration-300"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                index === current ? "w-8 bg-primary" : "w-4 bg-white/40 hover:bg-white/60"
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
