"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function Lightbox({
  src,
  alt,
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={alt}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/95 backdrop-blur-md p-6"
        onClick={onClose}
      >
        <button
          type="button"
          aria-label="Close preview"
          onClick={onClose}
          className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center border border-ink-500 text-paper hover:border-wire hover:text-wire transition-colors"
        >
          <X size={20} />
        </button>
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.94, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative aspect-[4/5] w-full max-w-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <Image src={src} alt={alt} fill sizes="90vw" className="object-cover" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
