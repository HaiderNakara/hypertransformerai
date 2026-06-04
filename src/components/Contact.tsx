import Link from "next/link";
import { experts, site } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[var(--color-accent)]/25 bg-[var(--color-card)] px-8 py-12 sm:px-12 sm:py-14">
          <div className="glow-orb absolute -right-20 -top-20 h-64 w-64" aria-hidden />

          <div className="relative">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready when you are.
            </h2>
            <p className="mt-3 max-w-md text-zinc-500">
              Drop a line or grab 30 min on Calendly — we&apos;ll tell you straight if
              we&apos;re a fit.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href={`mailto:${site.email}`}
                className="inline-flex justify-center rounded-full bg-[var(--color-accent)] px-7 py-3 text-sm font-bold text-black hover:bg-[var(--color-accent-hover)]"
              >
                {site.email}
              </Link>
              {experts.map((expert) => (
                <Link
                  key={expert.name}
                  href={expert.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center rounded-full border border-zinc-700 px-6 py-3 text-sm text-zinc-300 hover:border-[var(--color-accent)]/50 hover:text-white"
                >
                  {expert.name.split(" ")[0]} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
