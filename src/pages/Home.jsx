import { Link } from "react-router-dom";
import { HiArrowRight, HiOutlineDownload } from "react-icons/hi";
import { FaCheck } from "react-icons/fa";
import TestRun from "../components/TestRun.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import Socials from "../components/Socials.jsx";
import DomainIcon from "../components/DomainIcon.jsx";
import {
  coreSkills,
  domains,
  introParagraphs,
  philosophy,
  profile,
  roleSummary,
  stats,
} from "../data/content.js";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">
              {profile.role} @ {profile.company}
            </p>
            <h1 className="hero__title">
              Hi, I'm {profile.name}.<br />
              <span className="accent">I test beyond the happy path.</span>
            </h1>
            <p className="hero__lead">
              I validate workflows, investigate API behavior, and turn unexpected
              results into findings a team can act on.
            </p>
            <div className="hero__actions">
              <Link to="/project" className="btn btn--primary">
                Read the case study <HiArrowRight aria-hidden="true" />
              </Link>
              <a className="btn btn--ghost" href={profile.resumeUrl} download>
                <HiOutlineDownload aria-hidden="true" /> Download resume
              </a>
            </div>
          </div>
          <TestRun />
        </div>

        <div className="container">
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stats__item">
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="role-heading">
        <div className="container">
          <article className="card role">
            <p className="eyebrow">Current role</p>
            <h2 id="role-heading" className="role__title">
              {profile.role}{" "}
              <a href={profile.companyUrl} target="_blank" rel="noopener noreferrer" className="accent">
                @ {profile.company}
              </a>
            </h2>
            <p className="role__sub">Quality assurance · Web applications and APIs · {profile.location}</p>
            <p>{roleSummary}</p>
            <ul className="pills" aria-label="Core skills">
              {coreSkills.map((s) => (
                <li key={s} className="pill">
                  <FaCheck aria-hidden="true" /> {s}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="intro-heading">
        <div className="container intro">
          <SectionHeading id="intro-heading" eyebrow="About me" title="What I bring to a team" />
          <div className="prose">
            {introParagraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <Link to="/about" className="text-link">
              More about how I work <HiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="domains-heading">
        <div className="container">
          <SectionHeading
            id="domains-heading"
            eyebrow="Product domains"
            title="Where I test"
            intro="Multi-tenant workflows across web applications and backend APIs."
          />
          <div className="grid grid--2">
            {domains.map((d) => (
              <article key={d.id} className="card domain">
                <DomainIcon id={d.id} />
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
                <ul className="tags" aria-label="Focus">
                  {d.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="approach-heading">
        <div className="container">
          <blockquote className="card approach">
            <h2 id="approach-heading" className="eyebrow">
              Collaboration and ownership
            </h2>
            {philosophy.map((p, i) => (
              <p key={i} className={i === philosophy.length - 1 ? "approach__pull" : ""}>
                {p}
              </p>
            ))}
          </blockquote>
        </div>
      </section>

      <section className="section contact" aria-labelledby="contact-heading">
        <div className="container contact__inner">
          <h2 id="contact-heading">Let's talk quality.</h2>
          <p>
            Open to conversations about QA, API testing and automation. The quickest
            way to reach me is{" "}
            <a href={`mailto:${profile.email}`} className="text-link">
              {profile.email}
            </a>
            .
          </p>
          <Socials large />
        </div>
      </section>
    </>
  );
}
