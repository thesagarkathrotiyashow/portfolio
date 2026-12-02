import { cacheLife } from "next/cache";
import { profile } from "@/lib/content";

// Cache Components treats `new Date()` as an unstable value during prerender,
// so the year is cached and refreshed daily instead.
async function currentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  // Resolved on the server: no hydration swap, no stale placeholder year.
  const year = await currentYear();

  return (
    <footer className="border-t border-neutral-200 px-6 py-12 md:px-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-playfair text-2xl font-bold text-foreground sm:text-3xl">
            Get in touch
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 inline-block text-lg text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
          >
            {profile.email}
          </a>
        </div>

        <p className="text-sm text-neutral-500">
          &copy; {year} {profile.name}
        </p>
      </div>
    </footer>
  );
}
