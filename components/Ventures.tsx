import { ventures } from "@/lib/content";
import { VentureMark } from "@/components/icons";

export default function Ventures() {
  return (
    <section className="band" id="ventures" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2 className="sr-only-heading">Ventures</h2>
        <div className="grid3">
          {ventures.map((venture) => (
            <article className="card" key={venture.name}>
              <div className="mark">
                <VentureMark mark={venture.mark} />
              </div>
              <div className="role">{venture.role}</div>
              <h3>{venture.name}</h3>
              <p>{venture.description}</p>
              <ul>
                {venture.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a className="more" href={venture.href} target="_blank" rel="noopener noreferrer">
                {venture.linkLabel} &rarr;
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
