import Link from "next/link";
import { experts } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Experts() {
  return (
    <section id="experts" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Team"
          title="Talk to the builders"
          description="30 min. No pitch deck required."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {experts.map((expert) => (
            <article
              key={expert.name}
              className="card-hover flex flex-col rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card)] p-6"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 font-mono font-bold text-[var(--color-accent)]">
                  {expert.initials}
                </div>
                <div>
                  <h3 className="font-bold text-white">{expert.name}</h3>
                  <p className="text-sm text-zinc-500">{expert.role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-zinc-500">{expert.bio}</p>
              <Link
                href={expert.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] py-2.5 text-sm font-bold text-black hover:bg-[var(--color-accent-hover)]"
              >
                Book a call →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
