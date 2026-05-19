import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Users,
  Cake,
  Briefcase,
  Heart,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Catering",
  description:
    "Cateringskonsepter fra Mediterranean Bakeri: mezeplater, brødkurver, kakebord og bedriftslunsj — levert i Sarpsborg og omegn.",
};

const packages = [
  {
    name: "Middelhavsplate",
    from: "fra 295 kr / person",
    description:
      "Generøst utvalg av oster, spekemat, oliven, hummus, urter, hjemmebakt brød og sesong-grønnsaker.",
    items: [
      "Feta, halloumi, kashkaval",
      "Kalamata, hummus & muhammara",
      "Hjemmebakt focaccia",
      "Spekemat & fersk frukt",
    ],
    badge: "Populær",
    image:
      "https://images.unsplash.com/photo-1559054663-e8d23213f55c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Bedriftslunsj",
    from: "fra 185 kr / person",
    description:
      "Friske sandwich­er på surdeig, hjemmelaget supe, salat og en søt liten avslutning til hver gjest.",
    items: [
      "3 sandwich-varianter",
      "Salat & dressing",
      "Mineralvann eller kaffe",
      "Søt liten bakst",
    ],
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Kake- & dessertbord",
    from: "fra 245 kr / person",
    description:
      "Et eventyrlig bord med kaker, baklava, profiteroles, loukoumades og friske bær til markeringen.",
    items: [
      "3–5 kaker etter ønske",
      "Baklava & søt bakst",
      "Friske bær & frukt",
      "Espresso-stasjon (tillegg)",
    ],
    badge: "Signatur",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  },
];

const occasions = [
  { icon: Heart, label: "Bryllup & forlovelse" },
  { icon: Cake, label: "Dåp & konfirmasjon" },
  { icon: Briefcase, label: "Bedrift & seminar" },
  { icon: Users, label: "Familiefest" },
];

const steps = [
  {
    n: "01",
    t: "Fortell oss om dagen",
    d: "Antall gjester, dato, ønsker og eventuelle allergier — vi tilpasser etter behov.",
  },
  {
    n: "02",
    t: "Vi setter sammen menyen",
    d: "Innen 48 timer får du forslag, prisestimat og forslag til logistikk.",
  },
  {
    n: "03",
    t: "Vi baker & leverer",
    d: "Alt bakes ferskt på leveringsdagen og kommer pent presentert til døren.",
  },
];

export default function CateringPage() {
  return (
    <>
      <PageHero
        eyebrow="Catering"
        title={
          <>
            Middelhavet på{" "}
            <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
              bordet ditt.
            </em>
          </>
        }
        description="Fra intime middager til store markeringer — vi setter sammen vakre, generøse bord som får gjestene til å snakke lenge etter siste smule."
      />

      <section className="container">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {occasions.map((o, i) => (
            <Reveal key={o.label} delay={i * 0.05}>
              <div className="flex items-center gap-4 rounded-2xl border border-cocoa-100/40 dark:border-cream-100/10 bg-cream-50/60 dark:bg-cocoa-700/40 p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-terracotta-500/10 text-terracotta-500">
                  <o.icon className="h-5 w-5" />
                </span>
                <p className="text-sm font-medium">{o.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container py-24 md:py-32">
        <SectionHeading
          eyebrow="Våre konsepter"
          title={
            <>
              Tre måter å feire{" "}
              <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
                middelhavsk
              </em>{" "}
              på.
            </>
          }
          description="Velg et utgangspunkt — så skreddersyr vi sammen til ditt arrangement."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-cocoa-100/40 dark:border-cream-100/10 bg-cream-50/60 dark:bg-cocoa-700/40 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                <div className="relative aspect-[5/4] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(min-width:768px) 33vw, 90vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  {p.badge && (
                    <span className="absolute left-4 top-4 rounded-full bg-cocoa-700/90 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-sand-100">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-2xl text-cocoa-700 dark:text-cream-100">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-terracotta-500">
                    {p.from}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-cocoa-500/85 dark:text-cream-100/70">
                    {p.description}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-cocoa-600 dark:text-cream-100/85">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-500" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/kontakt"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-terracotta-500 hover:text-terracotta-600 dark:text-terracotta-300"
                  >
                    Forespør tilbud
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-cocoa-700 py-24 text-cream-100 md:py-32">
        <div className="container">
          <SectionHeading
            eyebrow="Slik bestiller du"
            title={
              <>
                Enkelt fra forespørsel til{" "}
                <em className="font-display italic text-terracotta-300">
                  ferdig levert.
                </em>
              </>
            }
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="rounded-3xl border border-cream-100/10 p-7">
                  <p className="font-display text-5xl text-terracotta-300">
                    {s.n}
                  </p>
                  <h3 className="mt-5 font-display text-xl">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-100/70">
                    {s.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <Link href="/kontakt" className="btn-primary">
                Be om et tilbud
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="tel:+4747761766"
                className="inline-flex items-center gap-2 rounded-full border border-cream-100/20 px-7 py-3.5 text-sm font-medium text-cream-100 transition-colors hover:border-terracotta-300 hover:text-terracotta-300"
              >
                Eller ring 477 61 766
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
