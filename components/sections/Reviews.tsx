"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { reviews } from "@/lib/reviews";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

export function Reviews() {
  return (
    <section className="relative overflow-hidden bg-sand-50 dark:bg-cocoa-700/50 py-24 md:py-32">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Det gjestene sier"
            title={
              <>
                4.9 av 5 fra{" "}
                <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
                  152 gjester
                </em>
              </>
            }
          />
          <div className="flex items-center gap-3 rounded-full border border-cocoa-200/40 dark:border-cream-100/15 bg-cream-50/80 dark:bg-cocoa-700/50 backdrop-blur px-5 py-2.5">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-terracotta-400 text-terracotta-400"
                />
              ))}
            </div>
            <span className="text-sm font-medium">
              {site.rating} på Google
            </span>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.article
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="card-soft relative flex h-full flex-col p-7"
            >
              <Quote className="h-7 w-7 text-terracotta-400/60" />
              <p className="mt-5 flex-1 text-pretty leading-relaxed text-cocoa-600 dark:text-cream-100/85">
                «{r.text}»
              </p>
              <div className="mt-7 flex items-center gap-3 border-t border-cocoa-100/40 dark:border-cream-100/10 pt-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-500/15 dark:bg-terracotta-500/20 text-xs font-medium text-terracotta-600 dark:text-terracotta-200">
                  {r.initials}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium">{r.name}</p>
                  <p className="text-xs text-cocoa-500/70 dark:text-cream-100/55">
                    {r.date}
                  </p>
                </div>
                <div className="flex">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-terracotta-400 text-terracotta-400"
                    />
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
