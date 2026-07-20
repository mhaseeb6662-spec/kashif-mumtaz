"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36 bg-ink-800/30">
      <div className="container-press">
        <SectionHeading
          eyebrow="File No. 006 — Competencies"
          title="The craft, sharpened over a decade on deadline."
          description="Editorial and leadership skills built across newsroom desks, field assignments, and bureau management."
        />

        <div className="grid grid-cols-1 gap-x-14 gap-y-8 md:grid-cols-2">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
            >
              <div className="mb-2.5 flex items-baseline justify-between">
                <span className="font-body text-sm text-paper">
                  {skill.name}
                </span>
                <span className="font-mono text-xs text-steel">
                  {skill.level}%
                </span>
              </div>
              <div className="h-[3px] w-full bg-ink-500/70">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                  className="h-full bg-wire"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
