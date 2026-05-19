import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Logo } from "@/components/Logo";
import { navigation, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-cocoa-100/40 dark:border-cream-100/10 bg-cocoa-700 text-cream-100">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-grain mix-blend-overlay" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-terracotta-500/30 blur-[120px]" />

      <div className="container relative z-10 grid gap-12 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm text-pretty text-sm leading-relaxed text-cream-100/70">
            Et lite bakeri med stor sjel — der middelhavsk håndverk møter
            skandinavisk presisjon. Vi baker for nabolaget, hver morgen, med
            de beste ingrediensene vi kan finne.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 transition-all hover:border-terracotta-300 hover:bg-terracotta-500/10 hover:text-terracotta-300"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={site.socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 transition-all hover:border-terracotta-300 hover:bg-terracotta-500/10 hover:text-terracotta-300"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-xs font-medium uppercase tracking-[0.25em] text-terracotta-300">
            Naviger
          </h4>
          <ul className="mt-5 space-y-3 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-cream-100/75 transition-colors hover:text-terracotta-300"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="text-xs font-medium uppercase tracking-[0.25em] text-terracotta-300">
            Besøk oss
          </h4>
          <ul className="mt-5 space-y-3 text-sm text-cream-100/75">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-300" />
              <span>
                {site.address.street}
                <br />
                {site.address.postal}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-300" />
              <a
                href={`tel:${site.phone}`}
                className="transition-colors hover:text-terracotta-300"
              >
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-300" />
              <a
                href={`mailto:${site.email}`}
                className="transition-colors hover:text-terracotta-300"
              >
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-300" />
              <span>Tir – Fre 07–17 · Lør 08–15</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative z-10 border-t border-cream-100/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream-100/60 md:flex-row">
          <p>
            © {new Date().getFullYear()} Mediterranean Bakeri. Bakt med
            kjærlighet i Sarpsborg.
          </p>
          <p>Org.nr. 000 000 000 · Personvern · Cookies</p>
        </div>
      </div>
    </footer>
  );
}
