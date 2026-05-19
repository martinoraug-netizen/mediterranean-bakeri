"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, MapPin } from "lucide-react";
import { site } from "@/lib/site";

const fade = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-terracotta-200/40 dark:bg-terracotta-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-32 left-[-15%] h-[28rem] w-[28rem] rounded-full bg-olive-200/40 dark:bg-olive-400/10 blur-[120px]" />

      <div className="container relative grid items-center gap-14 pt-10 pb-24 md:grid-cols-12 md:pt-20 md:pb-32">
        <div className="md:col-span-6">
          <motion.span
            {...fade}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            Bakeri · Sarpsborg siden 2019
          </motion.span>

          <motion.h1
            {...fade}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 font-display text-[2.8rem] leading-[1.05] tracking-tight text-cocoa-700 dark:text-cream-100 sm:text-6xl md:text-[4.2rem]"
          >
            Et bakeri{" "}
            <span className="relative inline-block">
              <span className="relative z-10">med</span>
            </span>{" "}
            <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
              middelhavs­hjerte
            </em>
            <br />i Sarpsborg.
          </motion.h1>

          <motion.p
            {...fade}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-cocoa-500/90 dark:text-cream-100/70 sm:text-lg"
          >
            Surdeigsbrød hevet i 24 timer, sprø børek, gylden baklava og en
            kopp ekte espresso. Vi bringer smaken av Hellas, Tyrkia og
            Italia til Håkons gate — bakt for hånd, hver morgen.
          </motion.p>

          <motion.div
            {...fade}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link href="/meny" className="btn-primary">
              Se menyen
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/catering" className="btn-ghost">
              Bestill catering
            </Link>
          </motion.div>

          <motion.div
            {...fade}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center gap-6 text-sm"
          >
            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-terracotta-400 text-terracotta-400"
                  />
                ))}
              </div>
              <span className="font-medium text-cocoa-700 dark:text-cream-100">
                {site.rating}
              </span>
              <span className="text-cocoa-500/80 dark:text-cream-100/60">
                · {site.reviewCount} Google-anmeldelser
              </span>
            </div>
            <div className="hidden h-4 w-px bg-cocoa-200/50 dark:bg-cream-100/15 sm:block" />
            <div className="flex items-center gap-2 text-cocoa-500/80 dark:text-cream-100/60">
              <MapPin className="h-4 w-4 text-terracotta-400" />
              {site.address.street}, {site.address.postal}
            </div>
          </motion.div>
        </div>

        {/* Image collage */}
        <div className="md:col-span-6">
          <div className="relative mx-auto grid h-[520px] w-full max-w-[560px] grid-cols-6 grid-rows-6 gap-3">
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-4 row-span-4 overflow-hidden rounded-[2rem] shadow-glow"
            >
              <Image
                src="https://images.unsplash.com/photo-1568827999250-3f6afff96e66?auto=format&fit=crop&w=900&q=80"
                alt="Flettet tsoureki med mandler"
                width={900}
                height={1100}
                className="h-full w-full object-cover"
                priority
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-2 col-start-5 row-span-3 overflow-hidden rounded-[1.5rem] shadow-soft"
            >
              <Image
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
                alt="Surdeigsbrød"
                width={600}
                height={800}
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-3 col-start-1 row-span-2 row-start-5 overflow-hidden rounded-[1.5rem] shadow-soft"
            >
              <Image
                src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80"
                alt="Profiteroles med sjokolade"
                width={600}
                height={500}
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-3 col-start-4 row-span-2 row-start-5 overflow-hidden rounded-[1.5rem] shadow-soft"
            >
              <Image
                src="https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=600&q=80"
                alt="Olivenfocaccia"
                width={600}
                height={500}
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -left-6 top-10 hidden rounded-2xl border border-cocoa-100/40 bg-cream-50/95 dark:border-cream-100/10 dark:bg-cocoa-700/90 px-5 py-4 shadow-soft backdrop-blur md:block"
            >
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-terracotta-500">
                Nybakt i dag
              </p>
              <p className="mt-1 font-display text-lg text-cocoa-700 dark:text-cream-100">
                Børek 07:00 🌅
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative border-y border-cocoa-100/40 dark:border-cream-100/10 bg-cream-100/40 dark:bg-cocoa-700/30 py-5">
        <div className="mask-fade-r flex overflow-hidden">
          <div className="flex animate-marquee items-center gap-12 pr-12 text-sm font-medium uppercase tracking-[0.28em] text-cocoa-500/70 dark:text-cream-100/50">
            {[
              "Håndlaget surdeig",
              "Ekte olivenolje",
              "Lange hevetider",
              "Single origin kaffe",
              "Friske urter",
              "Bakt hver morgen",
              "Lokalt og økologisk",
            ]
              .concat([
                "Håndlaget surdeig",
                "Ekte olivenolje",
                "Lange hevetider",
                "Single origin kaffe",
                "Friske urter",
                "Bakt hver morgen",
                "Lokalt og økologisk",
              ])
              .map((t, i) => (
                <span key={i} className="flex items-center gap-12 whitespace-nowrap">
                  {t}
                  <span className="h-1.5 w-1.5 rounded-full bg-terracotta-400/70" />
                </span>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
