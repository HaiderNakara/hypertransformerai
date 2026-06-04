import { industries } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Industries() {
  return (
    <section
      id="industries"
      className="border-t border-[var(--color-card-border)] bg-[var(--color-card)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industries"
          title="We've got you"
          description="Same playbook — tuned to your world."
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="card-hover flex items-center gap-3 rounded-xl border border-[var(--color-card-border)] bg-black px-4 py-4"
            >
              <span className="text-xl" aria-hidden>
                {industry.emoji}
              </span>
              <span className="text-sm font-medium text-zinc-300">{industry.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
