"use client";

import Image from "next/image";
import SectionReveal from "./SectionReveal";
import { useTranslation } from "../i18n/TranslationContext";

export default function AboutUs() {
  const { t } = useTranslation();

  return (
    <section
      id="about"
      className="py-[var(--spacing-section)] px-6 md:px-10"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <SectionReveal direction="left" once={false}>
            <div className="relative">
              <div className="aspect-[4/5] relative rounded-2xl overflow-hidden bg-divider/30">
                <Image
                  src="/logo.jpg"
                  alt="AMBRA - the_ambra_touch"
                  fill
                  className="object-contain p-12"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-accent/20 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-24 h-24 border border-accent/10 rounded-2xl -z-10" />
            </div>
          </SectionReveal>

          {/* Text Side */}
          <div className="flex flex-col gap-8">
            <SectionReveal once={false}>
              <p className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
                {t.about.subtitle}
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-ink leading-tight">
                {t.about.title}
                <br />
                <span className="text-gradient-accent">{t.about.highlight}</span>
              </h2>
            </SectionReveal>

            <SectionReveal delay={0.1} once={false}>
              <p className="text-base md:text-lg leading-relaxed text-muted">
                {t.about.p1}
              </p>
            </SectionReveal>

            <SectionReveal delay={0.2} once={false}>
              <p className="text-base md:text-lg leading-relaxed text-muted">
                {t.about.p2}
              </p>
            </SectionReveal>

            <SectionReveal delay={0.3} once={false}>
              <div className="flex flex-wrap gap-8 pt-4">
                <div>
                  <p className="font-display text-3xl font-bold text-ink">52+</p>
                  <p className="text-xs uppercase tracking-[0.15em] text-muted mt-1">
                    {t.about.stats.projects}
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-ink">133</p>
                  <p className="text-xs uppercase tracking-[0.15em] text-muted mt-1">
                    {t.about.stats.clients}
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-accent">∞</p>
                  <p className="text-xs uppercase tracking-[0.15em] text-muted mt-1">
                    {t.about.stats.passion}
                  </p>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.4} once={false}>
              <a
                href="https://instagram.com/the_ambra_touch"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mt-4 px-8 py-4 bg-accent text-white text-sm uppercase tracking-[0.2em] rounded-full hover:bg-accent/90 transition-colors duration-300 group"
              >
                {t.about.cta}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path
                    d="M3 8H13M13 8L9 4M13 8L9 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
