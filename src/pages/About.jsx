import { lazy, Suspense } from "react";
import { HiOutlineAcademicCap, HiOutlineBadgeCheck, HiOutlineLocationMarker } from "react-icons/hi";
import SectionHeading from "../components/SectionHeading.jsx";
import {
  about,
  dataTechniques,
  profile,
  responsibilities,
  skillGroups,
  tools,
  workflow,
} from "../data/content.js";

const Contributions = lazy(() => import("../components/Contributions.jsx"));

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="container about-head">
          <div>
            <SectionHeading as="h1" eyebrow="About" title={`I'm ${profile.name}.`} />
            <div className="prose">
              <p>
                I'm from {profile.hometown} and work as a {profile.role} at {profile.company},
                focusing on web applications, GraphQL APIs and end-to-end user workflows.
              </p>
              <p>
                I care about documenting reusable test scenarios, keeping requirements
                traceable to test cases, and sharing findings that stop issues before
                they reach production.
              </p>
              <p>
                Away from testing and exploratory coding, you'll find me{" "}
                {about.hobbies}.
              </p>
            </div>
          </div>
          <aside className="card facts" aria-label="Quick facts">
            <ul>
              <li>
                <HiOutlineLocationMarker aria-hidden="true" />
                <span>{profile.location}</span>
              </li>
              <li>
                <HiOutlineAcademicCap aria-hidden="true" />
                <span>{about.education}</span>
              </li>
              {about.certifications.map((c) => (
                <li key={c}>
                  <HiOutlineBadgeCheck aria-hidden="true" />
                  <span>Certified: {c}</span>
                </li>
              ))}
            </ul>
            <p className="facts__quote">"{about.quote}"</p>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="work-heading">
        <div className="container">
          <SectionHeading
            id="work-heading"
            eyebrow="At work"
            title="What I do"
            intro="Functional, API, integration and release validation."
          />
          <ol className="grid grid--3 numbered">
            {responsibilities.map((r) => (
              <li key={r.title} className="card">
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <p className="scope">
                  <span className="mono">Scope</span> {r.scope}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="flow-heading">
        <div className="container">
          <SectionHeading
            id="flow-heading"
            eyebrow="Workflow"
            title="From requirement to verified behavior"
          />
          <ol className="steps">
            {workflow.map((s, i) => (
              <li key={s.title} className="steps__item">
                <span className="steps__num mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>

          <h3 className="subhead">Working with data in QA</h3>
          <dl className="grid grid--3 techniques">
            {dataTechniques.map((t) => (
              <div key={t.title} className="techniques__item">
                <dt>{t.title}</dt>
                <dd>{t.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="skills-heading">
        <div className="container">
          <SectionHeading id="skills-heading" eyebrow="Skills" title="What I work with" />
          <div className="grid grid--3">
            {skillGroups.map((g) => (
              <div key={g.title} className="card">
                <h3 className="card__label">{g.title}</h3>
                <ul className="tags tags--plain">
                  {g.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h3 className="subhead">Tools</h3>
          <div className="grid grid--3">
            {tools.map((g) => (
              <div key={g.group} className="card">
                <h4 className="card__label">{g.group}</h4>
                <dl className="tool-list">
                  {g.items.map((t) => (
                    <div key={t.name}>
                      <dt>{t.name}</dt>
                      <dd>{t.use}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="gh-heading">
        <div className="container">
          <SectionHeading id="gh-heading" eyebrow="GitHub" title="Days I test and code" />
          <div className="card calendar">
            <Suspense fallback={<p className="muted">Loading contributions…</p>}>
              <Contributions username={profile.githubUser} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
