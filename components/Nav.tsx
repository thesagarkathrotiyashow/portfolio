import Link from "next/link";
import { profile } from "@/lib/content";

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <Link className="logo" href="/">
          <i>{profile.initials}</i>
          {profile.name}
        </Link>
        <div className="links">
          <Link href="/#ventures">Ventures</Link>
          <Link href="/#about">About</Link>
          <Link href="/#connect">Connect</Link>
          <Link className="cta" href="/work-with-me">
            Let&rsquo;s talk
          </Link>
        </div>
      </div>
    </nav>
  );
}
