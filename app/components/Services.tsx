"use client";

import { motion } from "framer-motion";
import SectionReveal from "./SectionReveal";
import { useTranslation } from "../i18n/TranslationContext";

const getServices = (t: any) => [
  {
    title: t.services.items[0].title,
    description: t.services.items[0].description,
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-accent">
        <rect x="4" y="6" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 10L16 18L28 10" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="16" cy="14" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: t.services.items[1].title,
    description: t.services.items[1].description,
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-accent">
        <rect x="6" y="4" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <line x1="16" y1="24" x2="16" y2="30" stroke="currentColor" strokeWidth="1.5" />
        <line x1="10" y1="30" x2="22" y2="30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M11 10H21M11 14H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: t.services.items[2].title,
    description: t.services.items[2].description,
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-accent">
        <rect x="3" y="8" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="10" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M15 17H25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M15 20H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export default function Services() {
  const { t } = useTranslation();
  const services = getServices(t);

  return (
    <section id="services" className="py-[var(--spacing-section)] px-6 md:px-10 bg-ink">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <SectionReveal className="text-center mb-20" once={false}>
          <p className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
            {t.services.subtitle}
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-paper">
            {t.services.title}
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="w-12 h-[1px] bg-paper/20" />
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <div className="w-12 h-[1px] bg-paper/20" />
          </div>
        </SectionReveal>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group relative p-8 md:p-10 rounded-2xl border border-paper/10 bg-paper/[0.03] backdrop-blur-sm hover:border-accent/40 transition-colors duration-500"
            >
              {/* Icon */}
              <div className="mb-6 p-3 w-fit rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-display text-xl md:text-2xl font-semibold text-paper mb-4 tracking-tight">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-paper/60 group-hover:text-paper/80 transition-colors duration-300">
                {service.description}
              </p>

              {/* Accent line at bottom */}
              <div className="absolute bottom-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-accent/0 to-transparent group-hover:via-accent/60 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
