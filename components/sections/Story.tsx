import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function Story() {
  return (
    <section className="container py-24 md:py-32">
      <div className="grid items-center gap-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <div className="relative">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80"
                  alt="Baker som steller surdeig"
                  fill
                  sizes="(min-width:768px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="absolute -bottom-10 -right-6 hidden w-56 rotate-3 overflow-hidden rounded-2xl border-4 border-cream-50 dark:border-cocoa-800 shadow-soft md:block">
                <Image
                  src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&w=500&q=80"
                  alt="Olivenlund i Hellas"
                  width={400}
                  height={500}
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="absolute -top-6 -left-4 hidden rounded-2xl bg-cocoa-700 px-6 py-5 text-cream-100 shadow-glow md:block">
                <p className="font-display text-3xl leading-none">6+</p>
                <p className="mt-1 text-[0.65rem] uppercase tracking-[0.22em] text-cream-100/70">
                  år i Sarpsborg
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="md:col-span-6 md:pl-6">
          <Reveal>
            <span className="eyebrow">Historien vår</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 h-display text-balance">
              Fra et kjøkken i{" "}
              <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
                Thessaloniki
              </em>{" "}
              til Håkons gate 9.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-pretty leading-relaxed text-cocoa-500/90 dark:text-cream-100/70">
              Da vi flyttet til Norge brakte vi med oss bestemors oppskrifter,
              en sekk durumhvete og en drøm om å dele Middelhavet med
              nabolaget. I dag står vi opp i grålysningen, fyrer i steinovnen
              og kna deig med samme tålmodighet som i hjembyen vår.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-pretty leading-relaxed text-cocoa-500/90 dark:text-cream-100/70">
              Vi tror på ærlige ingredienser, korte avstander, og at et godt
              brød er noe av det mest sjenerøse man kan gi bort.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 grid grid-cols-3 gap-4">
              {[
                { k: "24t", v: "Heving" },
                { k: "100%", v: "Surdeig" },
                { k: "0", v: "Tilsetninger" },
              ].map((s) => (
                <div
                  key={s.v}
                  className="card-soft px-4 py-5 text-center"
                >
                  <p className="font-display text-3xl text-cocoa-700 dark:text-cream-100">
                    {s.k}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-cocoa-500/70 dark:text-cream-100/60">
                    {s.v}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <Link
              href="/om-oss"
              className="mt-9 inline-flex items-center gap-2 text-sm font-medium text-terracotta-500 transition-colors hover:text-terracotta-600 dark:text-terracotta-300"
            >
              Les hele historien
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
