import { ventures } from "@/lib/content";

export default function Ventures() {
  return (
    <section
      id="ventures"
      className="border-t border-neutral-200 px-6 py-16 md:px-10 md:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="font-playfair text-2xl font-bold text-foreground sm:text-3xl">
          Ventures
        </h2>
        <p className="mt-2 text-neutral-500">
          Building value across multiple industries
        </p>

        {/* All three are on screen at once: no carousel, nothing behind an arrow. */}
        <ul className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
          {ventures.map((venture) => (
            <li key={venture.name} className="py-8">
              <div className="grid gap-4 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-10">
                <div>
                  <h3 className="flex items-center gap-2.5 font-playfair text-xl font-bold text-foreground">
                    <span
                      aria-hidden
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: venture.accent }}
                    />
                    {venture.name}
                  </h3>
                  <p className="mt-1.5 pl-[22px] text-sm font-medium text-accent">
                    {venture.tagline}
                  </p>
                </div>

                <div>
                  <p className="max-w-xl leading-relaxed text-neutral-700">
                    {venture.description}
                  </p>
                  <a
                    href={venture.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {venture.action}
                    <span aria-hidden>&rarr;</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
