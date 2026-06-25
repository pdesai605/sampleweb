"use client";

import { useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  currentIndex: number;
  open: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ images, currentIndex, open, onClose, onNavigate }: LightboxProps) {
  const [zoom, setZoom] = useState(1);

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < images.length - 1;
  const current = images[currentIndex];

  const goPrev = useCallback(() => {
    if (hasPrev) {
      setZoom(1);
      onNavigate(currentIndex - 1);
    }
  }, [hasPrev, currentIndex, onNavigate]);

  const goNext = useCallback(() => {
    if (hasNext) {
      setZoom(1);
      onNavigate(currentIndex + 1);
    }
  }, [hasNext, currentIndex, onNavigate]);

  useEffect(() => {
    if (!open) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handler);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handler);
    };
  }, [open, onClose, goPrev, goNext]);

  useEffect(() => {
    if (open) setZoom(1);
  }, [currentIndex, open]);

  if (!open || !current) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-primary transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setZoom((z) => Math.max(1, z - 0.5));
            }}
            aria-label="Zoom out"
            className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-primary transition-colors"
          >
            <ZoomOut className="h-5 w-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setZoom((z) => Math.min(3, z + 0.5));
            }}
            aria-label="Zoom in"
            className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-primary transition-colors"
          >
            <ZoomIn className="h-5 w-5" />
          </button>
        </div>

        {hasPrev && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-primary transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        {hasNext && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-primary transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}

        <motion.div
          key={current.src}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: zoom }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-[90vw] max-h-[80vh] w-full h-full flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            className="max-w-full max-h-[80vh] object-contain select-none"
            draggable={false}
          />
        </motion.div>

        {(current.caption || images.length > 1) && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-white px-4">
            {current.caption && <p className="text-sm md:text-base mb-1">{current.caption}</p>}
            <p className="text-xs text-white/60">
              {currentIndex + 1} / {images.length}
            </p>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
