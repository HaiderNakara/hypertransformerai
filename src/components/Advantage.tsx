import { advantagePoints } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Advantage() {
  return (
    <section className="border-y border-[var(--color-card-border)] bg-[var(--color-card)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="The play"
          title="We don't sell software."
          description="We fix how work flows — then wire in AI & automation."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {advantagePoints.map((point, i) => (
            <span
              key={point}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-black px-4 py-2 text-sm text-zinc-300"
            >
              <span className="font-mono text-xs text-[var(--color-accent)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              {point}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
