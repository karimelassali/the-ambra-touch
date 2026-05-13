"use client";

import { motion } from "framer-motion";
import SectionReveal from "./SectionReveal";
import { useTranslation } from "../i18n/TranslationContext";

const features = [
  { name: "voguepallette", handle: "@voguepallette" },
  { name: "women.power.italy", handle: "@women.power.italy" },
];

export default function FeaturedIn() {
  const { t } = useTranslation();

  return (
    <section className="py-[var(--spacing-section)] px-6 md:px-10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Top divider */}
        <SectionReveal once={false}>
          <div className="w-full h-[1px] bg-divider mb-16" />
        </SectionReveal>

        <SectionReveal className="text-center mb-12" once={false}>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            {t.featured.subtitle}
          </p>
        </SectionReveal>

        {/* Brand names */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
          {features.map((feature, i) => (
            <SectionReveal key={feature.name} delay={i * 0.15} once={false}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="text-center group cursor-default"
              >
                <p className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors duration-500">
                  {feature.name}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-muted mt-2">
                  {feature.handle}
                </p>
              </motion.div>
            </SectionReveal>
          ))}
        </div>

        {/* Bottom divider */}
        <SectionReveal delay={0.3} once={false}>
          <div className="w-full h-[1px] bg-divider mt-16" />
        </SectionReveal>
      </div>
    </section>
  );
}
