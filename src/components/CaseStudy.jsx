import { useRef, useState } from "react";
import { HiOutlineExclamation } from "react-icons/hi";
import { caseStudy } from "../data/content.js";

const tabs = [
  { id: "response", label: "Response (200 OK)" },
  { id: "request", label: "Request & variables" },
  { id: "schema", label: "Schema contract" },
];

export default function CaseStudy() {
  const [active, setActive] = useState("response");
  const tabRefs = useRef([]);

  // Arrow keys move between tabs, as the WAI-ARIA tabs pattern expects.
  function onKeyDown(e, index) {
    const delta = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!delta) return;
    e.preventDefault();
    const next = (index + delta + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <article className="card case" aria-labelledby="case-title">
      <p className="eyebrow">Featured case study · {caseStudy.meta}</p>
      <h2 id="case-title" className="case__title">
        {caseStudy.title}
      </h2>

      <div className="callout" role="note">
        <HiOutlineExclamation aria-hidden="true" />
        <p>
          <strong>The problem. </strong>
          {caseStudy.problem}
        </p>
      </div>

      <div className="case__grid">
        <div>
          <h3 className="card__label">Investigation approach</h3>
          <ol className="case__steps">
            {caseStudy.steps.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <span>{s.desc}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="card__label">What it shows</h3>
          <ul className="tags">
            {caseStudy.demonstrates.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <div className="takeaway">
            <h4>Key takeaway</h4>
            <p>{caseStudy.takeaway}</p>
          </div>
        </div>
      </div>

      <div className="code">
        <div className="code__tabs" role="tablist" aria-label="Sanitized payload samples">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => (tabRefs.current[i] = el)}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls="code-panel"
              tabIndex={active === t.id ? 0 : -1}
              className="code__tab"
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <pre
          id="code-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          tabIndex={0}
          className="code__panel"
        >
          <code>{caseStudy.samples[active]}</code>
        </pre>
        <p className="code__note">Sanitized sample. No production data.</p>
      </div>
    </article>
  );
}
