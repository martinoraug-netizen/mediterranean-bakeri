"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Flame, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const today = [
  {
    name: "Surdeigsbrød",
    note: "Ute kl. 07:00 — begrenset antall",
    image:
      "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=700&q=80",
    icon: Flame,
  },
  {
    name: "Børek med spinat",
    note: "Bakes kontinuerlig fra kl. 07:30",
    image:
      "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=700&q=80",
    icon: Sparkles,
  },
  {
    name: "Olivenfocaccia",
    note: "Ferdig kl. 09:00",
    image:
      "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=700&q=80",
    icon: Clock,
  },
];

export function FreshToday() {
  return (
    <section className="relative overflow-hidden bg-cocoa-700 py-24 text-cream-100 md:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] bg-grain mix-blend-overlay" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-terracotta-500/20 blur-[140px]" />

      <div className="container relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <Reveal>
              <span className="eyebrow">Nybakt i dag</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl md:text-6xl">
                Det er fortsatt{" "}
                <em className="italic text-terracotta-300">varmt</em> i ovnen.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-3 rounded-full border border-cream-100/15 px-5 py-2.5 text-xs uppercase tracking-[0.22em] text-cream-100/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta-300 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-terracotta-400" />
              </span>
              Oppdatert i morges
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {today.map((item, i) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-cream-100/10"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-800 via-cocoa-800/40 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-7">
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-terracotta-500/90 text-cream-50">
                  <item.icon className="h-4 w-4" />
                </div>
                <h3 className="font-display text-2xl text-cream-50">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-cream-100/70">{item.note}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
