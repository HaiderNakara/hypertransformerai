import Link from "next/link";
import { heroPills, site } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="hero-grid absolute inset-0" aria-hidden />
      <div
        className="glow-orb absolute top-0 right-0 h-[500px] w-[500px] translate-x-1/4 -translate-y-1/4"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)]/25 bg-[var(--color-accent)]/10 px-3 py-1 font-mono text-xs text-[var(--color-accent)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-accent)]" />
            {site.name}
          </p>

          <h1 className="mt-8 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            AI that{" "}
            <span className="gradient-text">ships</span>.
            <br />
            Not slides.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-zinc-400">
            {site.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-7 py-3 text-sm font-bold text-black transition-transform hover:scale-[1.02] hover:bg-[var(--color-accent-hover)]"
            >
              Let&apos;s go →
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-zinc-800 px-7 py-3 text-sm font-medium text-zinc-300 hover:border-[var(--color-accent)]/50 hover:text-white"
            >
              What we do
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {heroPills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-zinc-800/80 bg-zinc-950/80 px-3 py-1 font-mono text-xs text-zinc-500"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
