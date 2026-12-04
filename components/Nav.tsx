import Image from "next/image";
import Link from "next/link";
import avatar from "@/public/avatar.png";
import { profile } from "@/lib/content";

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <Link className="logo" href="/">
          <i>
            <Image src={avatar} alt="" width={32} height={32} priority />
          </i>
          {profile.name}
        </Link>
        <div className="links">
          <Link href="/#ventures">Ventures</Link>
          <Link href="/#about">About</Link>
          <Link className="cta" href="/work-with-me">
            Let&rsquo;s talk
          </Link>
        </div>
      </div>
    </nav>
  );
}
