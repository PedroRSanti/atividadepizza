"use client";

import { useState } from "react";
import type { JSX } from "react";

interface NavLink {
  href: string;
  label: string;
}

const links: NavLink[] = [
  { href: "#menu", label: "Menu" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

export default function Header(): JSX.Element {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <header className="site-header">
      <div className="container header-flex">
        <a href="#" className="header-logo">
          🍕 Bella Pizza
        </a>

        <nav className="desktop-nav">
          {links.map((link: NavLink) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
          <a href="#contato" className="nav-btn">
            Pedir Agora
          </a>
        </nav>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="mobile-menu-btn"
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="mobile-nav">
          {links.map((link: NavLink) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="mobile-nav-link"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="mobile-nav-btn"
          >
            Pedir Agora
          </a>
        </nav>
      )}
    </header>
  );
}