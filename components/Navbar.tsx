"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navigation, site } from "@/lib/site";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-cream-50/80 dark:bg-cocoa-800/80 backdrop-blur-xl shadow-[0_1px_0_0_rgba(85,61,42,0.08)] dark:shadow-[0_1px_0_0_rgba(242,233,216,0.06)]"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={active}
                className="nav-link"
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={`tel:${site.phone}`}
            className="hidden items-center gap-2 rounded-full border border-cocoa-200/40 dark:border-cream-100/15 px-4 py-2 text-xs font-medium tracking-wide text-cocoa-600 dark:text-cream-100 transition-colors hover:border-terracotta-300 hover:text-terracotta-500 dark:hover:text-terracotta-300 lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            {site.phoneDisplay}
          </a>
          <ThemeToggle />
          <Link
            href="/kontakt"
            className="hidden rounded-full bg-cocoa-700 px-5 py-2.5 text-xs font-medium tracking-wide text-cream-50 transition-all duration-300 hover:bg-terracotta-600 hover:shadow-glow md:inline-flex"
          >
            Bestill
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Åpne meny"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cocoa-200/40 dark:border-cream-100/15 md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-20 z-40 bg-cream-50/95 dark:bg-cocoa-800/95 backdrop-blur-xl md:hidden"
          >
            <motion.nav
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="container flex flex-col gap-1 pt-8"
            >
              {navigation.map((item, i) => {
                const active = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "block border-b border-cocoa-100/40 dark:border-cream-100/10 py-5 font-display text-3xl tracking-tight transition-colors",
                        active
                          ? "text-terracotta-500 dark:text-terracotta-300"
                          : "text-cocoa-700 dark:text-cream-100"
                      )}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-8 flex flex-col gap-3"
              >
                <a href={`tel:${site.phone}`} className="btn-ghost">
                  <Phone className="h-4 w-4" />
                  Ring {site.phoneDisplay}
                </a>
                <Link href="/kontakt" className="btn-primary">
                  Bestill nå
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
