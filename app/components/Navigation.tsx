"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import MagneticLink from "./MagneticLink";
import { useTranslation } from "../i18n/TranslationContext";
import { Language } from "../i18n/translations";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, lang, setLang } = useTranslation();

  const navLinks = [
    { label: t.nav.work, href: "#work" },
    { label: t.nav.events, href: "#events" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.about, href: "#about" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 w-full max-w-[100vw] overflow-hidden transition-all duration-500 ${
          scrolled
            ? "bg-paper/90 backdrop-blur-xl shadow-[0_1px_0_0_var(--color-divider)]"
            : "bg-transparent"
        }`}
      >
        <nav className="w-full max-w-[1400px] mx-auto px-4 md:px-10 flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="relative z-10 flex items-center gap-2 shrink-0">
            <Image
              src="/logo.jpg"
              alt="AMBRA Logo"
              width={32}
              height={32}
              className="rounded-full md:w-10 md:h-10 shrink-0"
              priority
            />
            <span className="font-display text-lg sm:text-2xl font-semibold tracking-wide text-ink shrink-0">
              AMBRA
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <MagneticLink
                key={link.href}
                href={link.href}
                className="group relative text-sm font-medium uppercase tracking-[0.15em] text-muted hover:text-ink transition-colors duration-300"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-accent transition-all duration-300 group-hover:w-full" />
              </MagneticLink>
            ))}
            
            {/* Language Switcher */}
            <div className="flex p-1 bg-ink/5 rounded-full border border-ink/5 relative overflow-hidden">
              <motion.div
                layoutId="lang-pill"
                className="absolute inset-y-1 bg-white rounded-full shadow-sm z-0"
                initial={false}
                animate={{
                  x: lang === "it" ? 0 : lang === "en" ? 36 : 72,
                  width: 32,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
              {(["it", "en", "ur"] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="relative z-10 w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity"
                  title={l.toUpperCase()}
                >
                  <img
                    src={`https://hatscripts.github.io/circle-flags/flags/${l === "en" ? "gb" : l === "ur" ? "pk" : l}.svg`}
                    alt={l}
                    className="w-5 h-5 rounded-full"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Hamburger & Lang */}
          <div className="flex gap-2 md:hidden relative z-10 items-center justify-end shrink-0">
            {/* Language Switcher (Mobile) */}
            <div className="flex p-1 bg-ink/5 rounded-full border border-ink/5 shrink-0">
              {(["it", "en", "ur"] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => { setLang(l); setMobileOpen(false); }}
                  className={`w-6 h-6 flex items-center justify-center rounded-full transition-colors ${
                    lang === l ? "bg-white shadow-sm" : "opacity-60"
                  }`}
                >
                  <img
                    src={`https://hatscripts.github.io/circle-flags/flags/${l === "en" ? "gb" : l === "ur" ? "pk" : l}.svg`}
                    alt={l}
                    className="w-4 h-4 rounded-full"
                  />
                </button>
              ))}
            </div>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 shrink-0 -mr-2"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-6 h-[1.5px] bg-ink origin-center"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-6 h-[1.5px] bg-ink"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-6 h-[1.5px] bg-ink origin-center"
              />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-paper flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl font-display font-semibold tracking-wide text-ink hover:text-accent transition-colors"
              >
                {link.label}
              </motion.a>
            ))}

            {/* Social links in mobile menu */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex gap-6 mt-8"
            >
              <a
                href="https://instagram.com/the_ambra_touch"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm uppercase tracking-[0.15em] text-muted hover:text-accent transition-colors"
              >
                Instagram
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
