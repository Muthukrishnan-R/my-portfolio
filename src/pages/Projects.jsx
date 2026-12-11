import { FaCheck, FaGithub } from "react-icons/fa";
import CaseStudy from "../components/CaseStudy.jsx";
import DomainIcon from "../components/DomainIcon.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { domains, engineeringProjects } from "../data/content.js";

function Highlights({ items }) {
  return (
    <ul className="checks">
      {items.map((h) => (
        <li key={h}>
          <FaCheck aria-hidden="true" /> {h}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Work"
            title="Case studies and testing work"
            intro="API investigations, product workflow validation, and automation projects."
          />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <CaseStudy />
        </div>
      </section>

      <section className="section" aria-labelledby="domain-work-heading">
        <div className="container">
          <SectionHeading
            id="domain-work-heading"
            eyebrow="Product domains"
            title="Domain testing at Talview"
            intro="End-to-end flows across assessment, scheduling and payment services."
          />
          <div className="grid grid--2">
            {domains.map((d) => (
              <article key={d.id} className="card domain">
                <DomainIcon id={d.id} />
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
                <Highlights items={d.highlights} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="eng-heading">
        <div className="container">
          <SectionHeading
            id="eng-heading"
            eyebrow="Engineering"
            title="Automation and side projects"
          />
          <div className="grid grid--2">
            {engineeringProjects.map((p) => (
              <article key={p.title} className="card project">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <Highlights items={p.highlights} />
                <ul className="tags" aria-label="Stack">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <a className="btn btn--ghost btn--sm" href={p.link} target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden="true" /> {p.linkLabel}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
