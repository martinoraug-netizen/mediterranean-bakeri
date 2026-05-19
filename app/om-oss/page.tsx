import type { Metadata } from "next";
import Image from "next/image";
import { Heart, Leaf, Wheat, Flame } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Om oss",
  description:
    "Historien bak Mediterranean Bakeri — fra Thessaloniki til Sarpsborg. Vårt håndverk, våre verdier og menneskene bak.",
};

const values = [
  {
    icon: Wheat,
    title: "Ekte råvarer",
    text: "Norsk steinmalt mel, ekstra virgin olivenolje fra Kreta og friske urter fra lokale dyrkere.",
  },
  {
    icon: Flame,
    title: "Steinovnen",
    text: "Vår spesialbygde steinovn gir brødene den karakteristiske, sprø skorpa og dype smaken.",
  },
  {
    icon: Leaf,
    title: "Lange hevetider",
    text: "Vi tar oss tid. 24 timer kald heving gir bedre smak, fordøyelighet og holdbarhet.",
  },
  {
    icon: Heart,
    title: "Familiedrevet",
    text: "Et bakeri drevet av et ektepar med stab som er som en familie — det merkes i alt vi lager.",
  },
];

const timeline = [
  {
    year: "2019",
    title: "Drømmen tar form",
    text: "Med en sekk mel, en surdeigstarter og bestemors notatbok åpner vi dørene i Håkons gate.",
  },
  {
    year: "2021",
    title: "Steinovnen kommer",
    text: "Spesialbygget steinovn installeres — surdeigsbrødene blir vår signatur.",
  },
  {
    year: "2023",
    title: "Catering tar av",
    text: "Vi begynner å levere middelhavsbord til bryllup, konfirmasjoner og bedrifter.",
  },
  {
    year: "2025",
    title: "152 5-stjerners",
    text: "Takket være nabolaget vårt — en av de best vurderte spisestedene i Sarpsborg.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Om bakeriet"
        title={
          <>
            Et lite bakeri med{" "}
            <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
              stor sjel.
            </em>
          </>
        }
        description="Vi er to bakere som forelsket oss i Norge, men aldri klarte å glemme smaken av hjem. Her er historien vår — og menneskene som bærer den."
      />

      <section className="container">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-soft">
              <Image
                src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&w=1200&q=80"
                alt="Bakeriet interiør"
                fill
                sizes="(min-width:768px) 60vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="md:col-span-5 md:pl-4">
            <Reveal>
              <span className="eyebrow">Vår filosofi</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-cocoa-700 dark:text-cream-100 sm:text-4xl">
                Mat skal smake av sted og tid.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 leading-relaxed text-cocoa-500/90 dark:text-cream-100/70">
                For oss handler baking om mer enn deig og varme. Det er en
                måte å vise omsorg på, en måte å invitere mennesker inn i
                familien vår. Hver dag forsøker vi å gjøre én ting litt
                bedre enn dagen før.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 leading-relaxed text-cocoa-500/90 dark:text-cream-100/70">
                Du finner oss midt i Sarpsborg, men oppskriftene kommer fra
                generasjoner med kjøkkenvisdom — fra det greske kjøkkenet,
                tyrkiske basarer og italienske landsbybakerier.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container py-24 md:py-32">
        <SectionHeading
          eyebrow="Det vi tror på"
          title={
            <>
              Fire prinsipper som styrer{" "}
              <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
                hver morgen.
              </em>
            </>
          }
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.05}>
              <div className="group h-full rounded-3xl border border-cocoa-100/40 dark:border-cream-100/10 bg-cream-50/60 dark:bg-cocoa-700/40 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-terracotta-500/10 text-terracotta-500 transition-colors group-hover:bg-terracotta-500 group-hover:text-cream-50">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl text-cocoa-700 dark:text-cream-100">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cocoa-500/85 dark:text-cream-100/70">
                  {v.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-sand-50 dark:bg-cocoa-700/40 py-24 md:py-32">
        <div className="container">
          <SectionHeading
            eyebrow="Reisen så langt"
            title={
              <>
                Fra en idé til{" "}
                <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
                  nabolagets bakeri.
                </em>
              </>
            }
          />
          <div className="relative mt-14">
            <div className="absolute left-4 top-2 bottom-2 w-px bg-cocoa-200/50 dark:bg-cream-100/15 md:left-1/2" />
            <ul className="space-y-12">
              {timeline.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.05}>
                  <li
                    className={
                      "relative grid gap-4 md:grid-cols-2 md:items-center " +
                      (i % 2 === 0 ? "" : "md:[direction:rtl]")
                    }
                  >
                    <div className="md:[direction:ltr]">
                      <span className="ml-12 inline-block rounded-full bg-terracotta-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-terracotta-500 md:ml-0">
                        {t.year}
                      </span>
                      <h3 className="ml-12 mt-3 font-display text-2xl text-cocoa-700 dark:text-cream-100 md:ml-0">
                        {t.title}
                      </h3>
                      <p className="ml-12 mt-2 text-cocoa-500/85 dark:text-cream-100/70 md:ml-0">
                        {t.text}
                      </p>
                    </div>
                    <span className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-terracotta-500 ring-4 ring-cream-50 dark:ring-cocoa-800 md:left-1/2" />
                    <div />
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
