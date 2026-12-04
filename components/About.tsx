import Image from "next/image";
import tedx from "@/public/tedx.jpg";
import { about, profile } from "@/lib/content";

export default function About() {
  return (
    <section className="band about" id="about">
      <div className="wrap">
        <div>
          <h2>{about.heading}</h2>
          <p>
            I trained as a mechanical engineer and hold an M.Tech in Design Engineering
            from Nirma University. Somewhere between drawings and design reviews, I
            realised what I really wanted to engineer were companies.
          </p>
          <p>
            Since then I&rsquo;ve built ventures across{" "}
            <strong>media, food and technology</strong>, from a growth agency working with
            brands across India to an AI company building what comes next. The podcast
            started as a way to learn from the people I admired. It became a stage where
            India&rsquo;s founders, leaders and spiritual voices tell the stories that
            shaped them.
          </p>
          <p>
            As a <strong>TEDx speaker</strong>, I share what building has taught me about
            media, youth and taking the first step. And through it all, I keep doing what
            I&rsquo;ve always done: starting the next thing.
          </p>
        </div>

        <figure className="tedx">
          <Image
            src={tedx}
            alt={`${profile.name} speaking on the TEDx stage`}
            fill
            sizes="(max-width: 900px) 90vw, 480px"
            placeholder="blur"
          />
          <figcaption>{about.photoCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
