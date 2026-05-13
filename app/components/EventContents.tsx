"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import SectionReveal from "./SectionReveal";
import { useTranslation } from "../i18n/TranslationContext";

interface EventItem {
  src: string;
  alt: string;
  category: string;
}

const eventItems: EventItem[] = [
  { src: "/works/Screenshot (10s).png", alt: "Brand Content Creation", category: "Event Branding" },
  { src: "/works/Screenshotas (10).png", alt: "Welcome Signage Design", category: "Signage" },
  { src: "/works/Screenshots (10).png", alt: "Bespoke Invitation Suite", category: "Celebrations" },
  { src: "/works/Scsreenshot (10).png", alt: "Custom Illustration Work", category: "Illustrations" },
  { src: "/works/Screenshot (10).png", alt: "Event Stationery", category: "Parties" },
  { src: "/works/Screendsshot (10).png", alt: "Place Card Details", category: "Table Decor" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export default function EventContents() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const { t } = useTranslation();

  return (
    <>
      <section id="events" className="py-[var(--spacing-section)] px-6 md:px-10 bg-ink/[0.02]">
        <div className="max-w-[1400px] mx-auto">
          {/* Section Header */}
          <SectionReveal className="text-center mb-16" once={false}>
            <p className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
              {t.events.subtitle}
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-ink">
              {t.events.title}
            </h2>
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="w-12 h-[1px] bg-divider" />
              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
              <div className="w-12 h-[1px] bg-divider" />
            </div>
            <p className="mt-6 text-sm md:text-base text-muted max-w-xl mx-auto">
              {t.events.description}
            </p>
          </SectionReveal>

          {/* Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {eventItems.map((item) => (
              <motion.div
                key={item.src + item.alt}
                variants={itemVariants}
                className="group relative cursor-pointer overflow-hidden rounded-xl bg-paper"
                onClick={() => setLightbox(item.src)}
              >
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative aspect-[4/5] overflow-hidden"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-all duration-700 group-hover:brightness-90"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Label */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-xs uppercase tracking-[0.2em] text-accent mb-1">
                      {item.category}
                    </p>
                    <p className="text-base font-display font-semibold text-white">
                      {item.alt}
                    </p>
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
                alt="Event content detail"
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
