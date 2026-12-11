import { HiOutlineDownload, HiOutlineExternalLink } from "react-icons/hi";
import SectionHeading from "../components/SectionHeading.jsx";
import { about, profile, stats } from "../data/content.js";

export default function Resume() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Resume"
            title="Experience at a glance"
            intro="QA Engineer with hands-on experience across web applications, GraphQL APIs and multi-tenant workflows."
          />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="card resume-summary">
            <div>
              <h2 className="role__title">
                {profile.role} · <span className="accent">{profile.company}</span>
              </h2>
              <p className="role__sub">
                {profile.location} · Assessment, proctoring, interview and payment domains
              </p>
              <ul className="resume-summary__facts">
                <li>{about.education}</li>
                <li>Certified: {about.certifications.join(" · ")}</li>
              </ul>
              <dl className="stats stats--compact">
                {stats.slice(0, 2).map((s) => (
                  <div key={s.label} className="stats__item">
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="resume-summary__actions">
              <a className="btn btn--primary" href={profile.resumeUrl} download>
                <HiOutlineDownload aria-hidden="true" /> Download PDF
              </a>
              <a className="btn btn--ghost" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                <HiOutlineExternalLink aria-hidden="true" /> Open in new tab
              </a>
            </div>
          </div>

          <div className="pdf">
            <object data={`${profile.resumeUrl}#view=FitH`} type="application/pdf" aria-label="Resume PDF">
              <p className="pdf__fallback">
                Your browser can't show the PDF here.{" "}
                <a className="text-link" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                  Open the resume
                </a>{" "}
                instead.
              </p>
            </object>
          </div>
        </div>
      </section>
    </>
  );
}
