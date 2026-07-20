"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
const photos=["/images/portrait.jpeg","/images/certificate.jpeg","/images/photo-1.jpeg","/images/photo-2.jpeg","/images/photo-3.jpeg","/images/logo.jpeg"];
export default function Gallery(){return <section id="gallery" className="relative py-28 md:py-36" dir="rtl"><div className="container-press"><SectionHeading eyebrow="فائل نمبر 005 — تصویری جھلکیاں" title="صحافتی سفر، اعزازات اور فیلڈ کی یادگار تصاویر" description="کاشف ممتاز کی منتخب صحافتی اور ذاتی تصاویر۔"/><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{photos.map((src,i)=><motion.div key={src} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="relative aspect-[4/3] overflow-hidden border border-ink-500 bg-black"><Image src={src} alt={`صحافتی تصویر ${i+1}`} fill sizes="(max-width:768px) 100vw,33vw" className="object-contain transition-transform duration-500 hover:scale-105"/></motion.div>)}</div></div></section>}
