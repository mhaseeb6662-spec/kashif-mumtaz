"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle, BadgeCheck } from "lucide-react";
import { profile, tickerHeadlines } from "@/lib/data";
const slides=["/images/portrait.jpeg","/images/photo-1.jpeg","/images/photo-2.jpeg","/images/photo-3.jpeg","/images/certificate.jpeg","/images/logo.jpeg"];
export default function Hero(){
 const [index,setIndex]=useState(0);
 useEffect(()=>{const id=setInterval(()=>setIndex(i=>(i+1)%slides.length),4000);return()=>clearInterval(id)},[]);
 return <section id="home" className="relative min-h-[100svh] overflow-hidden pt-24" dir="rtl">
  <div className="container-press grid min-h-[82svh] items-center gap-10 py-10 lg:grid-cols-[1fr_1.1fr]">
   <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} className="order-2 lg:order-1 text-right">
    <div className="mb-5 inline-flex items-center gap-2 border border-wire/50 px-3 py-1 text-xs text-wire"><span className="h-2 w-2 animate-pulse rounded-full bg-wire"/>نشر نیوز 64 ایچ ڈی پلس</div>
    <h1 className="font-display text-5xl font-bold leading-tight text-paper md:text-7xl">{profile.name}</h1>
    <p className="mt-4 text-xl text-wire">{profile.role} — {profile.organization}</p>
    <p className="mt-6 max-w-2xl text-lg leading-9 text-steel-light">{profile.tagline}</p>
    <div className="mt-8 flex flex-wrap justify-start gap-3 lg:justify-end">
      <a href={profile.social.whatsapp} target="_blank" className="inline-flex items-center gap-2 bg-wire px-6 py-3 font-semibold text-white"><MessageCircle size={18}/>خبر لگوانے کے لیے رابطہ کریں</a>
      <a href="#experience" className="border border-wire px-6 py-3 font-semibold text-paper">10 سالہ تجربہ</a>
    </div>
    <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 text-center">
      <div className="border border-ink-500 p-4"><b className="block text-2xl text-paper">10+</b><span className="text-xs text-steel">سال تجربہ</span></div>
      <div className="border border-ink-500 p-4"><b className="block text-2xl text-paper">کبیروالا</b><span className="text-xs text-steel">تحصیل</span></div>
      <div className="border border-ink-500 p-4"><b className="block text-2xl text-paper">خانیوال</b><span className="text-xs text-steel">ضلع</span></div>
    </div>
   </motion.div>
   <div className="order-1 lg:order-2 relative mx-auto w-full max-w-2xl">
    <div className="relative aspect-[4/5] overflow-hidden border border-ink-500 bg-ink-800 sm:aspect-[16/12]">
      <AnimatePresence mode="wait"><motion.div key={slides[index]} initial={{opacity:0,scale:1.03}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:.55}} className="absolute inset-0"><Image src={slides[index]} alt="کاشف ممتاز کی صحافتی تصاویر" fill priority sizes="(max-width:1024px) 100vw,50vw" className="object-contain bg-black"/></motion.div></AnimatePresence>
      <button aria-label="پچھلی تصویر" onClick={()=>setIndex((index-1+slides.length)%slides.length)} className="absolute left-3 top-1/2 z-10 -translate-y-1/2 bg-black/60 p-2 text-white"><ChevronLeft/></button>
      <button aria-label="اگلی تصویر" onClick={()=>setIndex((index+1)%slides.length)} className="absolute right-3 top-1/2 z-10 -translate-y-1/2 bg-black/60 p-2 text-white"><ChevronRight/></button>
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2">{slides.map((_,i)=><button key={i} onClick={()=>setIndex(i)} className={`h-2 rounded-full transition-all ${i===index?'w-7 bg-wire':'w-2 bg-white/60'}`} aria-label={`تصویر ${i+1}`}/>)}</div>
    </div>
    <div className="glass absolute -bottom-5 right-4 flex items-center gap-2 border border-wire/40 px-4 py-3 text-sm text-paper"><BadgeCheck className="text-wire"/>تصدیق شدہ صحافتی پروفائل</div>
   </div>
  </div>
  <div className="border-y border-ink-500 bg-ink-800/80"><div className="flex items-center"><b className="shrink-0 bg-wire px-5 py-3 text-white">تازہ خبر</b><div className="overflow-hidden py-3"><div className="flex w-max animate-marquee gap-16 whitespace-nowrap">{[...tickerHeadlines,...tickerHeadlines].map((h,i)=><span key={i} className="text-sm text-steel-light">{h}</span>)}</div></div></div></div>
 </section>
}
