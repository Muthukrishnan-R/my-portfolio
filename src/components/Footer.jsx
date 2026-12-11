import { profile } from "../data/content.js";
import Socials from "./Socials.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          Designed and built by {profile.name} · © {new Date().getFullYear()}
        </p>
        <Socials />
      </div>
    </footer>
  );
}
