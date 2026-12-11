import { heroChecks } from "../data/content.js";

// A terminal-style "test report" for the hero. Lines fade in one after
// another with CSS (see .testrun in global.css); reduced-motion users see
// the finished report straight away.
export default function TestRun() {
  const last = heroChecks.length + 1;
  return (
    <figure className="testrun">
      <div className="testrun__bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <code>qa-suite</code>
      </div>
      <div className="testrun__body">
        <p className="testrun__line" style={{ "--i": 0 }}>
          <span className="muted">$</span> run suite{" "}
          <span className="accent">talview.workflows</span>
        </p>
        <ul aria-label="Checks">
          {heroChecks.map((check, i) => (
            <li key={check} className="testrun__line" style={{ "--i": i + 1 }}>
              <span className="pass" aria-label="passed">✓</span> {check}
            </li>
          ))}
        </ul>
        <p className="testrun__line testrun__summary" style={{ "--i": last }}>
          <span className="pass">{heroChecks.length} passed</span>
          <span className="muted"> · 0 failed · edge cases included</span>
        </p>
      </div>
      <figcaption className="sr-only">
        An illustrative test run listing the kinds of checks I perform.
      </figcaption>
    </figure>
  );
}
