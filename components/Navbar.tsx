"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Radio } from "lucide-react";
import { nav, profile } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav
      .map((n) => document.querySelector(n.href))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "glass py-3" : "bg-transparent py-5"
      )}
    >
      <nav className="container-press flex items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-2 font-display text-lg tracking-tight text-paper"
        >
          <span className="flex h-2 w-2 rounded-full bg-wire animate-pulse-slow" />
          <span className="font-semibold">{profile.name.split(" ")[0]}</span>
          <span className="text-steel font-normal">
            {profile.name.split(" ").slice(1).join(" ")}
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "link-underline font-mono text-[11px] uppercase tracking-widest2 transition-colors",
                active === item.href
                  ? "text-wire"
                  : "text-steel-light hover:text-paper"
              )}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 border border-wire px-5 py-2.5 font-mono text-[11px] uppercase tracking-widest2 text-paper hover:bg-wire transition-colors"
          >
            <Radio size={13} strokeWidth={2} />
            رابطہ کریں
          </a>
        </div>

        <button
          type="button"
          aria-label="مینو کھولیں یا بند کریں"
          className="lg:hidden text-paper"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden glass"
          >
            <div className="container-press flex flex-col gap-1 py-4">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "py-2.5 font-mono text-xs uppercase tracking-widest2 border-b border-ink-500/60",
                    active === item.href ? "text-wire" : "text-steel-light"
                  )}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
