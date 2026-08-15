"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { ProjectImage } from "./ProjectImage";

const MAX_VISIBLE_THUMBS = 6;

export function ProjectGallery({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [showAllThumbs, setShowAllThumbs] = useState(false);

  const prev = useCallback(
    () => setIndex((i) => (i - 1 + images.length) % images.length),
    [images.length]
  );
  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, prev, next]);

  if (!images.length) return null;

  return (
    <div>
      {/* main carousel */}
      <div className="relative rounded-2xl overflow-hidden border border-border-soft bg-surface-2 card-shadow-lg h-[320px] sm:h-[400px] md:h-[460px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <ProjectImage
              src={images[index]}
              alt={`${name} screenshot ${index + 1}`}
              fill
              sizes="(min-width: 768px) 800px, 100vw"
              className="object-contain p-3 md:p-5"
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>

        <button
          onClick={() => setLightbox(true)}
          aria-label="Open fullscreen"
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-md border border-border-soft text-ink hover:text-accent transition-colors"
        >
          <Expand size={15} />
        </button>

        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-md border border-border-soft text-ink hover:text-accent transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-md border border-border-soft text-ink hover:text-accent transition-colors"
            >
              <ChevronRight size={18} />
            </button>
            <span className="absolute bottom-4 right-4 z-10 mono-label text-[10px] text-white bg-black/50 backdrop-blur-md rounded-full px-2.5 py-1">
              {index + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {/* thumbnails */}
      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
          {(showAllThumbs ? images : images.slice(0, MAX_VISIBLE_THUMBS)).map((src, i) => (
            <button
              key={src}
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1}`}
              className={`relative shrink-0 w-24 h-16 md:w-28 md:h-18 rounded-lg overflow-hidden border-2 bg-surface-2 transition-colors ${
                i === index ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <ProjectImage src={src} alt="" fill sizes="112px" className="object-contain p-1" />
            </button>
          ))}
          {!showAllThumbs && images.length > MAX_VISIBLE_THUMBS && (
            <button
              onClick={() => setShowAllThumbs(true)}
              className="shrink-0 w-24 h-16 md:w-28 md:h-18 rounded-lg border-2 border-transparent bg-surface-2 flex flex-col items-center justify-center text-text-muted hover:text-ink transition-colors"
            >
              <span className="text-sm font-semibold">+{images.length - MAX_VISIBLE_THUMBS}</span>
              <span className="text-[10px] mono-label">more</span>
            </button>
          )}
        </div>
      )}

      {/* lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
            onClick={() => setLightbox(false)}
          >
            <button
              onClick={() => setLightbox(false)}
              aria-label="Close fullscreen"
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X size={20} />
            </button>

            {images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous image"
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-5xl aspect-[16/10]"
              onClick={(e) => e.stopPropagation()}
            >
              <ProjectImage
                src={images[index]}
                alt={`${name} screenshot ${index + 1} fullscreen`}
                fill
                sizes="(min-width: 768px) 90vw, 100vw"
                className="object-contain"
              />
            </motion.div>

            {images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next image"
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
