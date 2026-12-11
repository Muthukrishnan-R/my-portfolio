import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { profile } from "../data/content.js";

const items = [
  { href: profile.socials.github, label: "GitHub", Icon: FaGithub },
  { href: profile.socials.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
  { href: profile.socials.instagram, label: "Instagram", Icon: FaInstagram },
  { href: `mailto:${profile.email}`, label: "Email", Icon: HiOutlineMail },
];

export default function Socials({ large = false }) {
  return (
    <ul className={`socials ${large ? "socials--large" : ""}`}>
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
