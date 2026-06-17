"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/site";

const navItems = [
  { href: "/", label: "Start" },
  { href: "/uslugi", label: "Usługi" },
  { href: "/kontakt", label: "Kontakt" }
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">AD</span>
          <span>
            <strong>{siteConfig.name}</strong>
            <small>osuszanie i pomoc po zalaniach</small>
          </span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-label="Otwórz menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav ${open ? "nav-open" : ""}`}>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="nav-cta">
            {siteConfig.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
