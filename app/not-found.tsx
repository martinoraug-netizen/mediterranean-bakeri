import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="eyebrow">404</span>
      <h1 className="mt-4 font-display text-5xl text-cocoa-700 dark:text-cream-100 sm:text-6xl">
        Den siden er ute av ovnen.
      </h1>
      <p className="mt-5 max-w-md text-cocoa-500/85 dark:text-cream-100/70">
        Vi finner ikke siden du leter etter — men vi har masse annet godt.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Tilbake til forsiden
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
