import Link from "next/link";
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
  const year = await currentYear();

  return (
    <footer>
      <div className="wrap">
        <span>
          &copy; {year} {profile.name}
        </span>
        <span>
          <Link href="/#ventures">Ventures</Link> &middot;{" "}
          <Link href="/#about">About</Link> &middot;{" "}
          <Link href="/work-with-me">Work with me</Link>
        </span>
      </div>
    </footer>
  );
}
