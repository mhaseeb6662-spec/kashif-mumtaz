"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 md:py-36">
      <div className="container-press">
        <SectionHeading
          eyebrow="File No. 007 — On The Record"
          title="What colleagues and partners say."
          description="Replace these with direct, attributable quotes from named colleagues or partner organizations."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass flex flex-col border border-ink-500/60 p-7"
            >
              <Quote size={22} className="text-wire" strokeWidth={1.5} />
              <p className="mt-5 flex-1 text-sm leading-relaxed text-steel-light">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-ink-500/60 pt-4">
                <div className="font-body text-sm text-paper">{t.name}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
                  {t.title}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
