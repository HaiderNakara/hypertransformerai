import { stats } from "@/lib/content";

export function Metrics() {
  return (
    <section className="border-y border-[var(--color-card-border)] bg-[var(--color-card)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-[var(--color-card-border)] px-4 py-8 text-center md:border-l md:py-10 first:md:border-l-0"
            >
              <p className="font-mono text-3xl font-bold text-[var(--color-accent)] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
