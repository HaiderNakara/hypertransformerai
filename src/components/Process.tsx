import { processSteps } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  return (
    <section id="process" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Process" title="Five beats. No maze." />

        <div className="mt-10 flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory md:grid md:grid-cols-5 md:overflow-visible">
          {processSteps.map((step) => (
            <div
              key={step.title}
              className="card-hover min-w-[140px] flex-1 snap-start rounded-xl border border-[var(--color-card-border)] bg-[var(--color-card)] p-4 md:min-w-0"
            >
              <span className="font-mono text-lg font-bold text-[var(--color-accent)]/60">
                {step.step}
              </span>
              <h3 className="mt-1 font-semibold text-white">{step.title}</h3>
              <p className="mt-1 text-xs text-zinc-500">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
