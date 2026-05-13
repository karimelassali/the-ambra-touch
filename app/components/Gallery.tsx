"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import SectionReveal from "./SectionReveal";
import { useTranslation } from "../i18n/TranslationContext";

interface GalleryItem {
  src: string;
  alt: string;
  aspect: "tall" | "square" | "wide";
}

const galleryItems: GalleryItem[] = [
  { src: "/works/Screenshot (10).png", alt: "Custom Invitation Design", aspect: "tall" },
  { src: "/works/Screenshot (10s).png", alt: "Event Branding Showcase", aspect: "wide" },
  { src: "/works/Screenshotas (10).png", alt: "Welcome Signage Detail", aspect: "square" },
  { src: "/works/Screenshots (10).png", alt: "Luxury Stationery Set", aspect: "tall" },
  { src: "/works/Scsreenshot (10).png", alt: "Botanical Illustration", aspect: "tall" },
  { src: "/works/Screendsshot (10).png", alt: "Wedding Card Design", aspect: "square" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export default function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const { t } = useTranslation();

  return (
    <>
      <section id="work" className="py-[var(--spacing-section)] px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto">
          {/* Section Header */}
          <SectionReveal className="text-center mb-16" once={false}>
            <p className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
              {t.gallery.subtitle}
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-ink">
              {t.gallery.title}
            </h2>
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="w-12 h-[1px] bg-divider" />
              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
              <div className="w-12 h-[1px] bg-divider" />
            </div>
          </SectionReveal>

          {/* Masonry Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            className="masonry-grid"
          >
            {galleryItems.map((item) => (
              <motion.div
                key={item.src}
                variants={itemVariants}
                className="masonry-item group cursor-pointer"
                onClick={() => setLightbox(item.src)}
              >
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="relative overflow-hidden rounded-lg bg-divider/30"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={600}
                    height={item.aspect === "tall" ? 800 : item.aspect === "wide" ? 400 : 600}
                    className="w-full h-auto object-cover transition-all duration-700 group-hover:brightness-95"
                    sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-500 flex items-end p-4">
                    <span className="text-white text-xs uppercase tracking-[0.15em] opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                      {item.alt}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lightbox-overlay"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-[90vw] max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox}
                alt="Gallery detail"
                width={1200}
                height={1200}
                className="max-w-full max-h-[85vh] object-contain rounded-lg"
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-paper text-ink flex items-center justify-center text-lg hover:bg-accent hover:text-white transition-colors shadow-lg"
                aria-label="Close lightbox"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
