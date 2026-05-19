import { Reveal } from "@/components/ui/Reveal";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: Props) {
  return (
    <div
      className={
        "max-w-2xl " + (align === "center" ? "mx-auto text-center" : "")
      }
    >
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="mt-4 h-display text-balance">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-pretty text-base leading-relaxed text-cocoa-500/90 dark:text-cream-100/70 sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
