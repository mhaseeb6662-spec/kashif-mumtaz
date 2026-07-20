"use client";

import { motion } from "framer-motion";
import {
  Landmark,
  ShieldAlert,
  Search,
  Users,
  Radio,
  Camera,
} from "lucide-react";
import { coverageAreas, type CoverageArea } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const icons: Record<CoverageArea["icon"], typeof Landmark> = {
  landmark: Landmark,
  "shield-alert": ShieldAlert,
  search: Search,
  users: Users,
  radio: Radio,
  camera: Camera,
};

export default function NewsCoverage() {
  return (
    <section id="coverage" className="relative py-28 md:py-36 bg-ink-800/30">
      <div className="container-press">
        <SectionHeading
          eyebrow="File No. 004 — Coverage Desks"
          title="Beats covered across a decade in the field."
          description="The bureau's reporting spans six core desks, each held to the same editorial standard."
        />

        <div className="grid grid-cols-1 gap-px overflow-hidden border border-ink-500/60 sm:grid-cols-2 lg:grid-cols-3 bg-ink-500/60">
          {coverageAreas.map((area, i) => {
            const Icon = icons[area.icon];
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
                className="group relative bg-ink-900 p-8 transition-colors hover:bg-ink-800"
              >
                <span className="font-mono text-[10px] text-steel">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon
                  size={24}
                  strokeWidth={1.5}
                  className="mt-4 text-wire"
                />
                <h3 className="mt-4 font-display text-lg text-paper">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-light">
                  {area.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
