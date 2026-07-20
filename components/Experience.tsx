"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36 bg-ink-800/30">
      <div className="container-press">
        <SectionHeading
          eyebrow="File No. 002 — Career Record"
          title="A career built one verified story at a time."
          description="From general assignment reporter to bureau leadership — the desks, deadlines, and responsibilities along the way."
        />

        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-ink-500 md:left-1/2" />

          <div className="space-y-12">
            {experience.map((item, i) => {
              const leftSide = i % 2 === 0;
              return (
                <motion.div
                  key={item.role + item.period}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: 0.05 }}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-16"
                >
                  <span className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center border border-wire bg-ink-900 md:left-1/2 md:-translate-x-1/2">
                    <span className="h-1.5 w-1.5 rounded-full bg-wire" />
                  </span>

                  <div
                    className={
                      leftSide
                        ? "pl-10 md:pl-0 md:pr-16 md:col-start-1 md:text-right"
                        : "pl-10 md:pl-16 md:col-start-2"
                    }
                  >
                    <div
                      className={`glass border border-ink-500/60 p-6 ${
                        leftSide ? "md:ml-auto" : ""
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest2 text-wire ${
                          leftSide ? "md:justify-end" : ""
                        }`}
                      >
                        <Briefcase size={13} />
                        {item.period}
                      </div>
                      <h3 className="mt-3 font-display text-xl text-paper">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-mono text-xs uppercase tracking-wide text-steel">
                        {item.org}
                      </p>
                      <ul
                        className={`mt-4 space-y-2 text-sm leading-relaxed text-steel-light ${
                          leftSide ? "md:text-right" : ""
                        }`}
                      >
                        {item.points.map((pt, idx) => (
                          <li key={idx}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* spacer for opposite column on desktop */}
                  <div
                    className={
                      leftSide ? "hidden md:block md:col-start-2" : "hidden md:block md:col-start-1 md:row-start-1"
                    }
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
