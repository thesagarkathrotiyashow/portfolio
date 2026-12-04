import Image from "next/image";
import Link from "next/link";
import portrait from "@/public/portrait.jpg";
import { profile } from "@/lib/content";
import { ArrowIcon } from "@/components/icons";

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <header className="band hero" id="top">
      <div className="wrap">
        <div>
          <p className="kicker">
            <b />
            {profile.kicker}
          </p>

          <h1>
            {first}
            <span>{rest.join(" ")}</span>
          </h1>

          <p className="lead">
            Curious by nature, founder by choice. I build companies across media, food,
            technology and AI, and on my podcast I sit across from the people who built
            India before me, <strong>to learn how they think.</strong>
          </p>

          <div className="btns">
            <Link className="btn dark" href="/work-with-me">
              Work with me
              <ArrowIcon />
            </Link>
            <Link className="btn light" href="/#ventures">
              See what I&rsquo;m building
            </Link>
          </div>
        </div>

        <div className="stage">
          <div className="ring" aria-hidden />
          <div className="ring r2" aria-hidden />
          <div className="photo">
            <Image
              src={portrait}
              alt={`${profile.name}, ${profile.role}`}
              fill
              sizes="(max-width: 900px) 70vw, 400px"
              placeholder="blur"
              priority
            />
          </div>
          <div className="sig" aria-hidden>
            {profile.name}
            <small>{profile.role}</small>
          </div>
        </div>
      </div>
    </header>
  );
}
