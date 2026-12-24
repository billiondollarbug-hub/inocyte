'use client';

import { useState } from 'react';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Products', href: '#products' },
  { label: 'Vision', href: '#vision' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner">
        <a href="#" className="header-logo">INOCYTE</a>
        <nav>
          <ul className={`header-nav${open ? ' open' : ''}`}>
            {NAV.map(n => (
              <li key={n.label}>
                <a href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#products" className="header-cta">Discover Our Ventures</a>
        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
}
