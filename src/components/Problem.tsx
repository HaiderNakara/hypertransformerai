import { beliefs, problemStatement } from "@/lib/content";

export function Problem() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
          {problemStatement.eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {problemStatement.headline}
        </h2>
        <p className="mt-4 max-w-xl text-zinc-500">{problemStatement.body}</p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beliefs.map((item) => (
            <div
              key={item.title}
              className="card-hover rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card)] p-5"
            >
              <h3 className="font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-zinc-500">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
