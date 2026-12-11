import { Link, useLocation } from "react-router-dom";

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <section className="page-head notfound">
      <div className="container">
        <p className="eyebrow">Test failed</p>
        <h1>404: expected 200</h1>
        <pre className="code__panel notfound__log">
          <code>{`GET ${pathname}
  expected: a page
  received: nothing`}</code>
        </pre>
        <p>This page doesn't exist. That one's a real defect, not an edge case.</p>
        <Link to="/" className="btn btn--primary">
          Back to home
        </Link>
      </div>
    </section>
  );
}
