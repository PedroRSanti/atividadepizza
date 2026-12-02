import type { JSX } from "react";

interface SocialLink {
  href: string;
  label: string;
  icon: string;
}

const socials: SocialLink[] = [
  { href: "#", label: "Instagram", icon: "📷" },
  { href: "#", label: "Facebook", icon: "📘" },
  { href: "#", label: "WhatsApp", icon: "💬" },
];

export default function Footer(): JSX.Element {
  return (
    <footer className="site-footer">
      <div className="container footer-flex">
        <p className="footer-logo">🍕 Bella Pizza</p>
        <p className="footer-copy">
          © {new Date().getFullYear()} Bella Pizza. Todos os direitos
          reservados.
        </p>
        <div className="social-links">
          {socials.map((social: SocialLink) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="social-icon-link"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}