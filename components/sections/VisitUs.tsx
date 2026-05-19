import { MapPin, Phone, Clock } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

export function VisitUs() {
  return (
    <section className="container pb-24 md:pb-32">
      <div className="grid overflow-hidden rounded-[2.5rem] border border-cocoa-100/40 dark:border-cream-100/10 bg-cream-50/60 dark:bg-cocoa-700/40 shadow-soft md:grid-cols-2">
        <div className="relative min-h-[400px]">
          <iframe
            src={site.mapsEmbed}
            title={`Kart til ${site.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full grayscale-[0.2] contrast-[0.95]"
            allowFullScreen
          />
        </div>

        <div className="p-8 md:p-12">
          <Reveal>
            <span className="eyebrow">Besøk bakeriet</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl tracking-tight text-cocoa-700 dark:text-cream-100 sm:text-4xl">
              Vi tar gjerne imot deg på{" "}
              <em className="italic text-terracotta-500 dark:text-terracotta-300">
                Håkons gate.
              </em>
            </h2>
          </Reveal>

          <div className="mt-8 space-y-6 text-sm">
            <Reveal delay={0.1}>
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-500/10 text-terracotta-500">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-medium text-cocoa-700 dark:text-cream-100">
                    Adresse
                  </p>
                  <p className="mt-1 text-cocoa-500/85 dark:text-cream-100/70">
                    {site.address.street}, {site.address.postal}
                  </p>
                  <a
                    href={site.maps}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-xs font-medium text-terracotta-500 hover:underline"
                  >
                    Få veibeskrivelse →
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-500/10 text-terracotta-500">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-medium text-cocoa-700 dark:text-cream-100">
                    Ring oss
                  </p>
                  <a
                    href={`tel:${site.phone}`}
                    className="mt-1 inline-block text-cocoa-500/85 dark:text-cream-100/70 hover:text-terracotta-500"
                  >
                    {site.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-500/10 text-terracotta-500">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <p className="font-medium text-cocoa-700 dark:text-cream-100">
                    Åpningstider
                  </p>
                  <ul className="mt-2 divide-y divide-cocoa-100/40 dark:divide-cream-100/10">
                    {site.hours.map((h) => (
                      <li
                        key={h.day}
                        className="flex items-center justify-between py-1.5 text-cocoa-500/85 dark:text-cream-100/70"
                      >
                        <span>{h.day}</span>
                        <span
                          className={
                            h.time === "Stengt"
                              ? "text-cocoa-400 dark:text-cream-100/40"
                              : "font-medium text-cocoa-700 dark:text-cream-100"
                          }
                        >
                          {h.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
