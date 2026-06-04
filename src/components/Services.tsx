import { services } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Pick your lane"
          description="Six ways we help you move faster."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="card-hover group flex flex-col rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card)] p-6 transition-transform hover:-translate-y-0.5"
            >
              <span className="text-2xl" aria-hidden>
                {service.emoji}
              </span>
              <h3 className="mt-3 text-lg font-bold text-white group-hover:text-[var(--color-accent-hover)]">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-zinc-500">{service.hook}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-black px-2 py-0.5 font-mono text-[10px] text-zinc-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
