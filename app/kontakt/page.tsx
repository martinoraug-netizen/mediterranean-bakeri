import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "./contact-form";
import { Reveal } from "@/components/ui/Reveal";
import { Mail, Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Ta kontakt med Mediterranean Bakeri i Sarpsborg — for bestillinger, catering, samarbeid og spørsmål.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontakt oss"
        title={
          <>
            Vi tar gjerne en{" "}
            <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
              prat.
            </em>
          </>
        }
        description="Enten du vil bestille, samarbeide eller bare hilse — vi svarer som regel innen ett døgn."
      />

      <section className="container pb-24">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="card-soft p-8 md:p-10">
              <h2 className="font-display text-2xl text-cocoa-700 dark:text-cream-100">
                Direkte kontakt
              </h2>
              <p className="mt-2 text-sm text-cocoa-500/80 dark:text-cream-100/70">
                Stikk gjerne innom — kaffen er på.
              </p>

              <ul className="mt-8 space-y-5 text-sm">
                <li className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-500/10 text-terracotta-500">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-cocoa-500/70 dark:text-cream-100/60">
                      Telefon
                    </p>
                    <a
                      href={`tel:${site.phone}`}
                      className="mt-1 block font-medium text-cocoa-700 dark:text-cream-100 hover:text-terracotta-500"
                    >
                      {site.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-500/10 text-terracotta-500">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-cocoa-500/70 dark:text-cream-100/60">
                      E-post
                    </p>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-1 block font-medium text-cocoa-700 dark:text-cream-100 hover:text-terracotta-500"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-500/10 text-terracotta-500">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-cocoa-500/70 dark:text-cream-100/60">
                      Adresse
                    </p>
                    <p className="mt-1 font-medium text-cocoa-700 dark:text-cream-100">
                      {site.address.street}
                      <br />
                      {site.address.postal}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-500/10 text-terracotta-500">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-[0.18em] text-cocoa-500/70 dark:text-cream-100/60">
                      Åpent
                    </p>
                    <ul className="mt-1 space-y-1 text-cocoa-700 dark:text-cream-100">
                      <li className="flex justify-between">
                        <span>Tir – Fre</span>
                        <span className="font-medium">07:00 – 17:00</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Lør</span>
                        <span className="font-medium">08:00 – 15:00</span>
                      </li>
                      <li className="flex justify-between text-cocoa-400 dark:text-cream-100/40">
                        <span>Søn – Man</span>
                        <span>Stengt</span>
                      </li>
                    </ul>
                  </div>
                </li>
              </ul>

              <div className="mt-8 flex items-center gap-3 border-t border-cocoa-100/40 dark:border-cream-100/10 pt-6">
                <a
                  href={site.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cocoa-200/50 dark:border-cream-100/15 transition-colors hover:border-terracotta-300 hover:text-terracotta-500"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={site.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cocoa-200/50 dark:border-cream-100/15 transition-colors hover:border-terracotta-300 hover:text-terracotta-500"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-7">
            <div className="card-soft p-8 md:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container pb-24">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-cocoa-100/40 dark:border-cream-100/10 shadow-soft">
            <iframe
              src={site.mapsEmbed}
              title={`Kart til ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full grayscale-[0.2] contrast-[0.95]"
              allowFullScreen
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
