import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FolderKanban,
  Inbox,
  Plus,
  Settings,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { requireAdmin } from '@/lib/auth';
import { formatTimeAgo } from '@/lib/format';
import { getDashboardStats, getMessages, getPublishedProjects, getSettings } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Overview',
};

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default async function AdminDashboardPage() {
  const admin = await requireAdmin();
  const stats = getDashboardStats();
  const messages = getMessages().slice(0, 5);
  const projects = getPublishedProjects().slice(0, 4);
  const settings = getSettings();
  const firstName = admin.name.split(/\s+/)[0] || admin.name;

  const cards = [
    {
      label: 'Published projects',
      value: String(stats.publishedProjects).padStart(2, '0'),
      foot:
        stats.totalProjects > stats.publishedProjects
          ? `${stats.totalProjects - stats.publishedProjects} draft${stats.totalProjects - stats.publishedProjects === 1 ? '' : 's'} hidden`
          : 'All projects are live',
      icon: FolderKanban,
      tone: 'lime',
      href: '/admin/projects',
    },
    {
      label: 'Unread messages',
      value: String(stats.unread).padStart(2, '0'),
      foot: `${stats.messages} message${stats.messages === 1 ? '' : 's'} in total`,
      icon: Inbox,
      tone: 'coral',
      href: '/admin/messages',
    },
    {
      label: 'Live services',
      value: String(stats.services).padStart(2, '0'),
      foot: 'Shown in the services section',
      icon: Sparkles,
      tone: 'sky',
      href: '/admin/services',
    },
    {
      label: 'Skills in toolbox',
      value: String(stats.skills).padStart(2, '0'),
      foot: 'Across all skill groups',
      icon: Wrench,
      tone: 'violet',
      href: '/admin/skills',
    },
  ];

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <span className="admin-kicker">Overview</span>
          <h1>Welcome back, {firstName}.</h1>
          <p>Here is a quick look at your portfolio and the messages waiting for you.</p>
        </div>
        <div className="admin-page-head__actions">
          <Link href="/admin/projects/new" className="abtn abtn--primary">
            <Plus size={16} /> New project
          </Link>
        </div>
      </div>

      <div className="stat-grid">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.label} href={card.href} className="stat-card">
              <div className="stat-card__top">
                <span className={`stat-card__icon stat-card__icon--${card.tone}`}>
                  <Icon size={19} />
                </span>
                <ArrowUpRight size={16} className="stat-card__arrow" />
              </div>
              <strong className="stat-card__value">{card.value}</strong>
              <span className="stat-card__label">{card.label}</span>
              <small className="stat-card__foot">{card.foot}</small>
            </Link>
          );
        })}
      </div>

      <div className="dash-grid">
        <section className="panel">
          <div className="panel__head">
            <div>
              <h2>Recent messages</h2>
              <p>Notes sent through the contact form.</p>
            </div>
            <Link href="/admin/messages" className="panel__link">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          {messages.length > 0 ? (
            <ul className="message-list">
              {messages.map((message) => (
                <li key={message.id}>
                  <Link href={`/admin/messages/${message.id}`} className={`message-item ${message.read ? '' : 'is-unread'}`}>
                    <span className="message-item__avatar">{initialsOf(message.name)}</span>
                    <span className="message-item__body">
                      <span className="message-item__top">
                        <strong>{message.name}</strong>
                        <small>{formatTimeAgo(message.createdAt)}</small>
                      </span>
                      <span className="message-item__subject">{message.subject || 'Project inquiry'}</span>
                      <span className="message-item__preview">{message.message}</span>
                    </span>
                    {!message.read ? <span className="unread-dot" aria-label="Unread" /> : null}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <span className="empty-state__icon">
                <Inbox size={22} />
              </span>
              <h3>No messages yet</h3>
              <p>When someone sends the contact form on your website, it will appear here.</p>
            </div>
          )}
        </section>

        <div className="dash-side">
          <section className="panel">
            <div className="panel__head">
              <div>
                <h2>Quick actions</h2>
                <p>Common things you may want to change.</p>
              </div>
            </div>
            <div className="quick-list">
              <Link href="/admin/projects/new" className="quick-link">
                <span className="quick-link__icon">
                  <Plus size={18} />
                </span>
                <span>
                  <strong>Add a new project</strong>
                  <small>Show new work on your portfolio</small>
                </span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/admin/settings" className="quick-link">
                <span className="quick-link__icon">
                  <Settings size={18} />
                </span>
                <span>
                  <strong>Edit site content</strong>
                  <small>Hero text, about, contact details</small>
                </span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/admin/messages" className="quick-link">
                <span className="quick-link__icon">
                  <Inbox size={18} />
                </span>
                <span>
                  <strong>Read messages</strong>
                  <small>{stats.unread > 0 ? `${stats.unread} unread waiting` : 'You are all caught up'}</small>
                </span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>

          <section className="panel">
            <div className="panel__head">
              <div>
                <h2>Site at a glance</h2>
                <p>What visitors see right now.</p>
              </div>
            </div>
            <div className="glance">
              <div className="glance__row">
                <span>
                  <CheckCircle2 size={17} /> Website status
                </span>
                <strong className="glance__live">Live</strong>
              </div>
              <div className="glance__row">
                <span>Availability badge</span>
                <strong>{settings.availability || 'Hidden'}</strong>
              </div>
              <div className="glance__row">
                <span>Primary email</span>
                <strong>{settings.email_primary}</strong>
              </div>
              <div className="glance__row">
                <span>Featured work</span>
                <strong>{projects.length > 0 ? projects[0].title : 'None yet'}</strong>
              </div>
            </div>
            <div className="panel__foot">
              <a href="/" target="_blank" rel="noopener noreferrer" className="abtn abtn--ghost abtn--sm">
                View website <ArrowUpRight size={14} />
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
