import Image from "next/image";
import portrait from "@/public/portrait.png";
import { profile, socials, ventures } from "@/lib/content";

export default function Hero() {
  const show = ventures[0];
  const agency = ventures[1];

  return (
    <section className="px-6 pt-16 pb-20 md:px-10 md:pt-24 md:pb-28">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
        <div>
          {/* One H1 reading "Hi, I'm Sagar Kathrotiya": the greeting is set
              smaller so the name still carries the page visually. */}
          <h1 className="font-playfair text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            <span className="block text-2xl font-normal tracking-normal text-neutral-500 sm:text-3xl">
              Hi, I&rsquo;m
            </span>
            <span className="mt-2 block">{profile.name}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-700 sm:text-xl">
            {profile.intro}
          </p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-neutral-500">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={show.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent"
            >
              {show.action}
            </a>
            <a
              href={agency.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              {agency.action}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-500">
            <a
              href={`mailto:${profile.email}`}
              className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {profile.email}
            </a>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="order-first md:order-last">
          <div className="relative mx-auto flex w-[240px] items-end justify-center lg:w-[300px]">
            <div
              aria-hidden
              className="absolute bottom-0 h-[240px] w-[240px] rounded-full bg-accent lg:h-[300px] lg:w-[300px]"
            />
            <Image
              src={portrait}
              alt={`${profile.name}, ${profile.role}`}
              sizes="(min-width: 1024px) 300px, 240px"
              placeholder="blur"
              priority
              className="relative h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
