"use client";

import * as React from "react";
import { AnimatePresence, motion, LayoutGroup } from "framer-motion";
import { products, categories } from "@/lib/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { cn } from "@/lib/utils";

export function MenuList() {
  const [active, setActive] = React.useState<string>("all");

  const filtered = React.useMemo(
    () =>
      active === "all"
        ? products
        : products.filter((p) => p.category === active),
    [active]
  );

  return (
    <section className="container pb-24">
      <LayoutGroup>
        <div className="sticky top-20 z-30 -mx-5 mb-10 bg-cream-50/85 dark:bg-cocoa-800/85 px-5 py-4 backdrop-blur-xl">
          <div className="mask-fade-r flex overflow-x-auto">
            <div className="flex items-center gap-2 pr-12">
              {categories.map((c) => {
                const isActive = active === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActive(c.id)}
                    className={cn(
                      "relative whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "text-cream-50"
                        : "text-cocoa-600/85 dark:text-cream-100/70 hover:text-terracotta-500 dark:hover:text-terracotta-300"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menu-pill"
                        className="absolute inset-0 rounded-full bg-terracotta-500 shadow-soft"
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative">{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </LayoutGroup>

      <AnimatePresence mode="popLayout">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <p className="py-20 text-center text-cocoa-500/70 dark:text-cream-100/60">
          Ingen produkter i denne kategorien akkurat nå.
        </p>
      )}
    </section>
  );
}
