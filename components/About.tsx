"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { about, profile } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="container-press grid grid-cols-1 gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm lg:sticky lg:top-28"
        >
          <div className="relative aspect-square w-full overflow-hidden border border-ink-500/80">
            <Image
              src="/images/about-square.jpg"
              alt={`${profile.name} portrait`}
              fill
              sizes="(max-width: 1024px) 80vw, 32vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-4 -top-4 h-full w-full border border-wire/30 -z-10" />
          <div className="mt-6 border-l-2 border-wire pl-4">
            <p className="font-display italic text-lg leading-snug text-paper text-balance">
              &ldquo;{about.mission}&rdquo;
            </p>
            <span className="mt-2 block font-mono text-[10px] uppercase tracking-widest2 text-steel">
              — Editorial Mission
            </span>
          </div>
        </motion.div>

        {/* Copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <span className="eyebrow">{about.eyebrow}</span>
            <h2 className="mt-3 font-display text-3xl md:text-[2.6rem] leading-[1.1] text-paper text-balance">
              {about.heading}
            </h2>
          </motion.div>

          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="leading-relaxed text-steel-light"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 grid grid-cols-2 gap-6 border-t border-ink-500/70 pt-8 sm:grid-cols-4"
          >
            {about.stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl text-wire sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-steel">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass mt-10 flex gap-4 border border-ink-500/60 p-6"
          >
            <Quote size={22} className="shrink-0 text-wire" strokeWidth={1.5} />
            <p className="text-sm leading-relaxed text-steel-light">
              Every story carries a byline and a responsibility. Accuracy
              first, always sourced, always accountable — that&apos;s the
              standard this bureau reports to.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
