"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-cocoa-100/40 dark:border-cream-100/10 bg-cream-50/80 dark:bg-cocoa-700/40 shadow-soft transition-shadow duration-500 hover:shadow-glow"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa-700/40 via-transparent to-transparent opacity-60" />

        {product.badge && (
          <span
            className={cn(
              "absolute left-4 top-4 rounded-full px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] backdrop-blur",
              product.badge === "Signatur" &&
                "bg-cocoa-700/90 text-sand-100",
              product.badge === "Populær" &&
                "bg-terracotta-500/95 text-cream-50",
              product.badge === "Nybakt" &&
                "bg-olive-300/90 text-cocoa-700",
              product.badge === "Ny" &&
                "bg-sand-100/95 text-cocoa-700"
            )}
          >
            {product.badge}
          </span>
        )}

        <button
          aria-label={`Legg til ${product.name}`}
          className="absolute bottom-4 right-4 inline-flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-cream-50/95 text-cocoa-700 opacity-0 shadow-soft transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-terracotta-500 hover:text-cream-50"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl leading-snug text-cocoa-700 dark:text-cream-100">
            {product.name}
          </h3>
          <span className="shrink-0 rounded-full bg-sand-100 dark:bg-cocoa-700/60 px-3 py-1 text-xs font-medium text-cocoa-700 dark:text-sand-100">
            {product.price}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-cocoa-500/90 dark:text-cream-100/70">
          {product.description}
        </p>
      </div>
    </motion.article>
  );
}
