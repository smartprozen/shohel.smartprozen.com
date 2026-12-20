'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Sparkles,
  UserRound,
  Wrench,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { logoutAction } from '@/app/admin/actions';
import { BrandMark } from '@/components/BrandMark';
import type { Admin } from '@/lib/types';

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
  badge?: boolean;
};

const NAV: NavItem[] = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { href: '/admin/services', label: 'Services', icon: Sparkles },
  { href: '/admin/skills', label: 'Skills', icon: Wrench },
  { href: '/admin/messages', label: 'Messages', icon: Inbox, badge: true },
  { href: '/admin/settings', label: 'Site content', icon: Settings },
  { href: '/admin/account', label: 'Account', icon: UserRound },
];

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'A';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function AdminShell({
  admin,
  unread,
  children,
}: {
  admin: Admin;
  unread: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const activeItem =
    NAV.find((item) => (item.exact ? pathname === item.href : pathname.startsWith(item.href))) || NAV[0];

  return (
    <div className="admin-shell">
      <aside id="admin-sidebar" className={`admin-sidebar ${open ? 'is-open' : ''}`} aria-label="Admin sidebar">
        <div className="admin-sidebar__head">
          <Link href="/admin" className="admin-brand">
            <BrandMark size={34} />
            <span className="admin-brand__word">
              shohel<span>.</span>
            </span>
            <span className="admin-brand__tag">CMS</span>
          </Link>
          <button
            type="button"
            className="admin-sidebar__close"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="admin-nav" aria-label="Admin navigation">
          <span className="admin-nav__label">Workspace</span>
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`admin-nav__link ${active ? 'is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon size={18} strokeWidth={1.9} />
                <span>{item.label}</span>
                {item.badge && unread > 0 ? <em className="admin-nav__badge">{unread}</em> : null}
              </Link>
            );
          })}
        </nav>

        <div className="admin-sidebar__bottom">
          <a href="/" target="_blank" rel="noopener noreferrer" className="admin-view-site">
            <ExternalLink size={15} /> View website
          </a>
          <div className="admin-user">
            <span className="admin-user__avatar">{initialsOf(admin.name)}</span>
            <div className="admin-user__meta">
              <strong>{admin.name}</strong>
              <small>{admin.email}</small>
            </div>
          </div>
          <form action={logoutAction}>
            <button type="submit" className="admin-signout">
              <LogOut size={16} /> Sign out
            </button>
          </form>
        </div>
      </aside>

      {open ? (
        <button type="button" className="admin-overlay" aria-label="Close menu" onClick={() => setOpen(false)} />
      ) : null}

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button
              type="button"
              className="admin-menu-btn"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="admin-sidebar"
            >
              <Menu size={21} />
            </button>
            <Link href="/admin" className="admin-topbar__brand">
              <BrandMark size={28} />
              <span>
                shohel<span>.</span>
              </span>
            </Link>
            <span className="admin-topbar__crumb">/ {activeItem.label}</span>
          </div>
          <div className="admin-topbar__right">
            <a href="/" target="_blank" rel="noopener noreferrer" className="abtn abtn--ghost abtn--sm">
              View website <ExternalLink size={14} />
            </a>
          </div>
        </header>

        <main className="admin-content">{children}</main>
      </div>
    </div>
  );
}
