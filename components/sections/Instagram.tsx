"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram as InstaIcon, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

const photos = [
  "photo-1568827999250-3f6afff96e66",
  "photo-1509440159596-0249088772ff",
  "photo-1586444248902-2f64eddc13df",
  "photo-1488477181946-6428a0291777",
  "photo-1565958011703-44f9829ba187",
  "photo-1601979031925-424e53b6caaa",
  "photo-1539252554453-80ab65ce3586",
  "photo-1517701604599-bb29b565090c",
];

export function InstagramFeed() {
  return (
    <section className="container py-24 md:py-32">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Reveal>
            <span className="eyebrow">
              <InstaIcon className="h-3.5 w-3.5" />
              @mediterraneanbakeri
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 h-display text-balance">
              Følg oss for{" "}
              <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
                dagsfersk
              </em>{" "}
              inspirasjon.
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-terracotta-500 hover:text-terracotta-600 dark:text-terracotta-300"
          >
            Følg oss
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {photos.map((id, i) => (
          <motion.a
            key={id}
            href={site.socials.instagram}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.04 }}
            className="group relative aspect-square overflow-hidden rounded-2xl"
          >
            <Image
              src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`}
              alt="Instagram post"
              fill
              sizes="(min-width:640px) 25vw, 50vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-cocoa-800/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <InstaIcon className="h-7 w-7 text-cream-50" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
