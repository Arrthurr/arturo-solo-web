'use client';

import Link from 'next/link';
import { useState, useRef } from 'react';
import ThemeToggle from './ThemeToggle';

const links = (
  <>
    <Link href="/#work">Work</Link>
    <Link href="/#team">About</Link>
    <Link href="/#process">How it works</Link>
    <Link href="/#services">Pricing</Link>
  </>
);

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <div className="studio" id="top">
      <div className="wrap">
        <header
          onKeyDown={(event) => {
            if (event.key === 'Escape' && open) {
              setOpen(false);
              toggle.current?.focus();
            }
          }}
        >
          <Link className="name" href="/">
            Arturo Solo
          </Link>
          <nav aria-label="Main navigation">{links}</nav>
          <div className="header-actions">
            <ThemeToggle />
            <Link className="get-in-touch" href="/contact">
              Get in touch<span aria-hidden="true">　↗</span>
            </Link>
          </div>
          <button
            className="menu"
            ref={toggle}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className={open ? 'mobile-nav open' : 'mobile-nav'}
            onClick={() => setOpen(false)}
          >
            {links}
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
      </div>
    </div>
  );
}
