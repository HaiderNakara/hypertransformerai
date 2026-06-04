import { quote, results } from "@/lib/content";

export function Results() {
  return (
    <section className="border-y border-[var(--color-card-border)] bg-[var(--color-card)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Results
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white">Numbers people care about</h2>
            <blockquote className="mt-8 border-l-2 border-[var(--color-accent)] pl-4">
              <p className="text-zinc-300">&ldquo;{quote.text}&rdquo;</p>
              <footer className="mt-2 font-mono text-xs text-zinc-600">— {quote.who}</footer>
            </blockquote>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {results.map((result) => (
              <li
                key={result}
                className="flex items-center gap-3 rounded-lg border border-[var(--color-card-border)] bg-black px-4 py-3 text-sm text-zinc-300"
              >
                <span className="text-[var(--color-accent)]">✓</span>
                {result}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
