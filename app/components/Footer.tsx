"use client";

import SectionReveal from "./SectionReveal";
import MagneticLink from "./MagneticLink";
import { useTranslation } from "../i18n/TranslationContext";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="relative pt-[var(--spacing-section)] pb-10 px-6 md:px-10">
      {/* Accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-accent" />

      <div className="max-w-[1400px] mx-auto">
        {/* Main Footer Content */}
        <SectionReveal className="text-center mb-16" once={false}>
          <p className="text-xs uppercase tracking-[0.3em] text-muted mb-6">
            {t.footer.subtitle}
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-ink">
            the_ambra_touch
          </h2>
        </SectionReveal>

        {/* Social Links */}
        <SectionReveal delay={0.1} className="flex justify-center gap-10 mb-16" once={false}>
          <MagneticLink
            href="https://instagram.com/the_ambra_touch"
            className="text-sm uppercase tracking-[0.15em] text-muted hover:text-accent transition-colors duration-300"
          >
            {t.footer.instagram}
          </MagneticLink>
          <MagneticLink
            href="mailto:hello@ambratouch.com"
            className="text-sm uppercase tracking-[0.15em] text-muted hover:text-accent transition-colors duration-300"
          >
            {t.footer.email}
          </MagneticLink>
        </SectionReveal>

        {/* Bottom bar */}
        <div className="border-t border-divider pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted/60">
            © {new Date().getFullYear()} AMBRA. {t.footer.rights}
          </p>
          <p className="text-xs text-muted/40">
            {t.footer.desc}
          </p>
        </div>
      </div>
    </footer>
  );
}
