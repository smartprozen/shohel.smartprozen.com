'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV = [
  { label: 'Work', hash: 'work' },
  { label: 'Services', hash: 'services' },
  { label: 'About', hash: 'about' },
  { label: 'Contact', hash: 'contact' },
];

export function SiteHeader({ logoText, siteName }: { logoText: string; siteName: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const home = pathname === '/';

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const hrefFor = (hash: string) => (home ? `#${hash}` : `/#${hash}`);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="brand" aria-label={`${siteName} — home`} onClick={() => setOpen(false)}>
          <BrandMark />
          <span className="brand__word">
            {logoText || 'shohel'}
            <span className="brand__dot">.</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          {NAV.map((item) => (
            <a key={item.hash} href={hrefFor(item.hash)} className="site-nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a href={hrefFor('contact')} className="btn btn--lime btn--small site-header__cta">
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`mobile-nav ${open ? 'is-open' : ''}`}>
        <nav className="container mobile-nav__inner" aria-label="Mobile navigation">
          {NAV.map((item, index) => (
            <a key={item.hash} href={hrefFor(item.hash)} className="mobile-nav__link" onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>
              {item.label}
            </a>
          ))}
          <a href={hrefFor('contact')} className="btn btn--lime mobile-nav__cta" onClick={() => setOpen(false)}>
            Start a project <ArrowUpRight size={18} />
          </a>
        </nav>
      </div>
    </header>
  );
}
