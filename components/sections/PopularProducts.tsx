import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function PopularProducts() {
  const popular = products.filter((p) => p.badge).slice(0, 6);

  return (
    <section className="container py-24 md:py-32">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Populære favoritter"
          title={
            <>
              Bakt for{" "}
              <em className="font-display italic text-terracotta-500 dark:text-terracotta-300">
                nabolaget
              </em>
            </>
          }
          description="Et utvalg av det våre gjester elsker mest — fra signaturens surdeig til den lille honning­søte loukoumades."
        />
        <Reveal delay={0.15}>
          <Link
            href="/meny"
            className="group inline-flex items-center gap-2 text-sm font-medium text-terracotta-500 transition-colors hover:text-terracotta-600 dark:text-terracotta-300"
          >
            Se hele menyen
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {popular.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
