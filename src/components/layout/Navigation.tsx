"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { useLocale } from "@/contexts/LocaleContext";
import { useActiveSection } from "@/hooks/useActiveSection";
import { BRAND, NAV_IDS } from "@/lib/brand";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLocale();
  const sectionIds = useMemo(() => ["hero", ...NAV_IDS.map((l) => l.id)], []);
  const activeSection = useActiveSection(sectionIds);
  const { scrollY } = useScroll();

  const navLinks = useMemo(
    () => [
      { href: "#featured", label: t.nav.tukuy, id: "featured" },
      { href: "#work", label: t.nav.work, id: "work" },
      { href: "#about", label: t.nav.about, id: "about" },
      { href: "#contact", label: t.nav.contact, id: "contact" },
    ],
    [t]
  );

  const backgroundColor = useTransform(
    scrollY,
    [0, 80],
    ["rgba(10, 15, 13, 0)", "rgba(10, 15, 13, 0.92)"]
  );
  const borderColor = useTransform(
    scrollY,
    [0, 80],
    ["rgba(90, 143, 90, 0)", "rgba(90, 143, 90, 0.12)"]
  );

  return (
    <>
      <motion.header
        className="fixed top-0 right-0 left-0 z-40 border-b backdrop-blur-md"
        style={{ backgroundColor, borderColor }}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4"
          aria-label={t.nav.main}
        >
          <motion.a
            href="#hero"
            className="group min-w-0 shrink font-display leading-tight"
            whileHover={{ scale: 1.02 }}
          >
            <span className="hidden truncate text-lg tracking-wide md:block lg:text-xl">
              {BRAND.fullName}
            </span>
            <span className="md:hidden">
              <span className="block text-[10px] uppercase tracking-[0.35em] text-fern/70">
                {BRAND.firstName}
              </span>
              <span className="block text-base italic">{BRAND.lastName}</span>
            </span>
          </motion.a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-2 -bottom-0.5 h-px bg-gradient-to-r from-yungas-mist via-fern to-gold"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <button
              className="rounded-full p-2 text-muted transition-colors hover:bg-fern/10 hover:text-foreground lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col items-center justify-center gap-6 bg-background/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="mb-2 font-display text-sm italic text-muted">
              {BRAND.fullName}
            </p>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="font-display text-3xl italic text-foreground/90"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
