import Link from "next/link";
import { navLinks, site } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-card-border)] bg-black py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-semibold text-white">
            Hyper<span className="text-[var(--color-accent)]">Transformer</span>AI
          </p>
          <p className="mt-1 text-sm text-zinc-600">{site.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-500 hover:text-[var(--color-accent)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-4 text-center text-xs text-zinc-700 sm:px-6 lg:px-8">
        © {year} {site.name}
      </p>
    </footer>
  );
}
