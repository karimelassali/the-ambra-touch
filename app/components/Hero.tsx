"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslation } from "../i18n/TranslationContext";

const letterVariants = {
  hidden: { opacity: 0, y: 80 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.5 + i * 0.08,
      duration: 1,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

const heroTitle = "AMBRA";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-paper via-paper to-accent-light/10 pointer-events-none" />

      {/* Logo mark */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mb-8"
      >
        <Image
          src="/logo.jpg"
          alt="AMBRA Logo"
          width={100}
          height={100}
          className="rounded-full shadow-lg shadow-accent/10"
          priority
        />
      </motion.div>

      {/* Title — staggered letter reveal */}
      <h1 className="relative z-10 flex overflow-hidden" dir="ltr">
        {heroTitle.split("").map((letter, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={letterVariants}
            initial="hidden"
            animate="visible"
            className="font-display text-[clamp(4rem,12vw,12rem)] font-bold leading-none tracking-[0.05em] text-ink"
          >
            {letter}
          </motion.span>
        ))}
      </h1>

      {/* Accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-6 mb-6 flex items-center gap-3"
      >
        <div className="w-16 h-[1px] bg-divider origin-left" />
        <div className="w-2 h-2 rounded-full bg-accent" />
        <div className="w-16 h-[1px] bg-divider origin-right" />
      </motion.div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-sm md:text-base uppercase tracking-[0.3em] text-muted font-light text-center"
      >
        {t.hero.tagline.split('|').map((part, index, array) => (
          <span key={index}>
            {part.trim()}
            {index < array.length - 1 && <span className="text-accent mx-2">|</span>}
          </span>
        ))}
      </motion.p>

      {/* Artist subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="relative z-10 mt-4 text-xs uppercase tracking-[0.2em] text-muted/60"
      >
        {t.hero.subtitle}
      </motion.p>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted/50">
          {t.hero.scroll}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            width="16"
            height="24"
            viewBox="0 0 16 24"
            fill="none"
            className="text-muted/40"
          >
            <path
              d="M7.29289 23.7071C7.68342 24.0976 8.31658 24.0976 8.70711 23.7071L15.0711 17.3431C15.4616 16.9526 15.4616 16.3195 15.0711 15.9289C14.6805 15.5384 14.0474 15.5384 13.6569 15.9289L8 21.5858L2.34315 15.9289C1.95262 15.5384 1.31946 15.5384 0.928932 15.9289C0.538408 16.3195 0.538408 16.9526 0.928932 17.3431L7.29289 23.7071ZM7 0V23H9V0H7Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
