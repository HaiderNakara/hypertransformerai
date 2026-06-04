import { whyUs } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function WhyUs() {
  return (
    <section className="border-t border-[var(--color-card-border)] bg-[var(--color-card)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why us" title="Low fluff. High signal." />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[var(--color-card-border)] bg-black p-5"
            >
              <h3 className="font-semibold text-[var(--color-accent)]">{item.title}</h3>
              <p className="mt-2 text-sm text-zinc-500">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
