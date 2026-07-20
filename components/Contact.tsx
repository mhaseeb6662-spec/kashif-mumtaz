"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Facebook,
  MessageCircle,
  Music2,
  Map as MapIcon,
  CheckCircle2,
} from "lucide-react";
import { profile } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const socials = [
  { icon: Facebook, href: profile.social.facebook, label: "فیس بک" },
  { icon: Music2, href: profile.social.tiktok, label: "ٹک ٹاک" },
  { icon: MessageCircle, href: profile.social.whatsapp, label: "واٹس ایپ" },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Wire this up to your form handler / API route of choice
    // (e.g. Resend, Formspree, or a Next.js Route Handler under app/api/contact).
    setStatus("sent");
  }

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-ink-800/30">
      <div className="container-press">
        <SectionHeading
          eyebrow="فائل نمبر 008 — رابطہ"
          title="خبر لگوانے یا رابطے کے لیے پیغام بھیجیں"
          description="تازہ خبر، عوامی مسئلہ یا موقع کی کوریج کے لیے فون یا واٹس ایپ پر رابطہ کریں۔"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4 border border-ink-500/60 p-5">
              <Mail size={20} className="mt-0.5 shrink-0 text-wire" strokeWidth={1.5} />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
                  ای میل
                </div>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline mt-1 block text-paper"
                >
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 border border-ink-500/60 p-5">
              <Phone size={20} className="mt-0.5 shrink-0 text-wire" strokeWidth={1.5} />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
                  فون نمبر
                </div>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="link-underline mt-1 block text-paper"
                >
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 border border-ink-500/60 p-5">
              <MapPin size={20} className="mt-0.5 shrink-0 text-wire" strokeWidth={1.5} />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
                  پتہ
                </div>
                <p className="mt-1 text-paper">{profile.address}</p>
              </div>
            </div>

            <div className="border border-ink-500/60 p-5">
              <div className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
                سوشل میڈیا پر رابطہ
              </div>
              <div className="mt-3 flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center border border-ink-500 text-steel-light transition-colors hover:border-wire hover:text-wire"
                  >
                    <s.icon size={16} strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative flex h-48 items-center justify-center overflow-hidden border border-ink-500/60 bg-ink-900">
              <div className="absolute inset-0 opacity-[0.15] [background-image:linear-gradient(#8a8d93_1px,transparent_1px),linear-gradient(90deg,#8a8d93_1px,transparent_1px)] [background-size:24px_24px]" />
              <div className="relative flex flex-col items-center gap-2 text-steel">
                <MapIcon size={22} strokeWidth={1.5} />
                <span className="font-mono text-[10px] uppercase tracking-widest2">
                  کبیروالا، خانیوال
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="glass border border-ink-500/60 p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
                  پورا نام
                </label>
                <input
                  required
                  type="text"
                  name="name"
                  placeholder="اپنا نام لکھیں"
                  className="mt-2 w-full border border-ink-500 bg-transparent px-4 py-3 text-sm text-paper placeholder:text-steel focus:border-wire focus:outline-none"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
                  ای میل
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full border border-ink-500 bg-transparent px-4 py-3 text-sm text-paper placeholder:text-steel focus:border-wire focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
                  موضوع
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="خبر یا رابطے کا موضوع"
                  className="mt-2 w-full border border-ink-500 bg-transparent px-4 py-3 text-sm text-paper placeholder:text-steel focus:border-wire focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
                  پیغام
                </label>
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="اپنا پیغام لکھیں"
                  className="mt-2 w-full resize-none border border-ink-500 bg-transparent px-4 py-3 text-sm text-paper placeholder:text-steel focus:border-wire focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "sent"}
              className="mt-6 inline-flex items-center gap-2.5 bg-wire px-7 py-3.5 font-mono text-xs uppercase tracking-widest2 text-paper transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              {status === "sent" ? (
                <>
                  <CheckCircle2 size={15} />
                  پیغام بھیج دیا گیا
                </>
              ) : (
                <>
                  <Send size={15} strokeWidth={2} />
                  پیغام بھیجیں
                </>
              )}
            </button>
            {status === "sent" && (
              <p className="mt-3 text-xs text-steel-light">
                شکریہ، جلد آپ سے رابطہ کیا جائے گا۔
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
