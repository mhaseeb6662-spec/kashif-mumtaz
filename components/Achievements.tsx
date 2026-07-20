"use client";

import { motion } from "framer-motion";
import { Award, Mic, Eye, Megaphone, Shield, Flag } from "lucide-react";
import { achievements, type Achievement } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const icons: Record<Achievement["icon"], typeof Award> = {
  award: Award,
  mic: Mic,
  eye: Eye,
  megaphone: Megaphone,
  shield: Shield,
  flag: Flag,
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28 md:py-36">
      <div className="container-press">
        <SectionHeading
          eyebrow="File No. 003 — Recognitions"
          title="Awards, exclusives, and moments the bureau is proud of."
          description="A record of the coverage and recognition that has defined the last decade of work."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group relative border border-ink-500/60 p-7 transition-colors hover:border-wire/50"
              >
                <div className="flex items-start justify-between">
                  <Icon
                    size={26}
                    strokeWidth={1.5}
                    className="text-wire transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  <span className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
                    {item.year}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg leading-snug text-paper text-balance">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel-light">
                  {item.description}
                </p>
                <div className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-wire transition-transform duration-300 group-hover:scale-x-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
