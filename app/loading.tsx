export default function Loading() {
  return (
    <div className="container flex min-h-[40vh] items-center justify-center py-24">
      <div className="flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-cocoa-500/70 dark:text-cream-100/60">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta-400 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-terracotta-500" />
        </span>
        Henter ferskvarer…
      </div>
    </div>
  );
}
