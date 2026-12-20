import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import type { Settings } from '@/lib/types';
import { normalizeUrl, phoneHref } from '@/lib/format';
import { BrandMark } from './BrandMark';

export function SiteFooter({ settings }: { settings: Settings }) {
  const year = new Date().getFullYear();
  const socials = [
    { label: 'GitHub', url: normalizeUrl(settings.social_github || '') },
    { label: 'LinkedIn', url: normalizeUrl(settings.social_linkedin || '') },
    { label: 'Facebook', url: normalizeUrl(settings.social_facebook || '') },
    { label: 'YouTube', url: normalizeUrl(settings.social_youtube || '') },
  ].filter((item) => /^https?:\/\//i.test(item.url));
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href="/" className="brand brand--footer" aria-label={`${settings.site_name} — home`}>
              <BrandMark size={40} />
              <span className="brand__word">
                {settings.logo_text || 'shohel'}
                <span className="brand__dot">.</span>
              </span>
            </Link>
            <p>{settings.footer_text}</p>
            {socials.length > 0 ? (
              <div className="site-footer__socials">
                {socials.map((item) => (
                  <a key={item.label} href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.label} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="site-footer__col">
            <h3>Explore</h3>
            <Link href="/#work">Work</Link>
            <Link href="/#services">Services</Link>
            <Link href="/#about">About</Link>
            <Link href="/#contact">Contact</Link>
          </div>

          <div className="site-footer__col">
            <h3>Get in touch</h3>
            <a href={`mailto:${settings.email_primary}`}>
              <Mail size={15} /> {settings.email_primary}
            </a>
            <a href={phoneHref(settings.phone_primary)}>
              <Phone size={15} /> {settings.phone_primary}
            </a>
            <span className="site-footer__address">
              <MapPin size={15} /> {settings.address}
            </span>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {settings.site_name}. All rights reserved.
          </p>
          <p className="site-footer__built">
            Built with Next.js and SQLite · <Link href="/admin/login">Admin</Link>
          </p>
          <a href="#top" className="site-footer__top-link" aria-label="Back to top">
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
