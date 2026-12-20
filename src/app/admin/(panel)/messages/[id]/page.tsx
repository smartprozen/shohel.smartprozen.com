import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Mail, MailOpen, Reply } from 'lucide-react';
import { DeleteForm } from '@/components/admin/DeleteForm';
import { RefreshAdminCounts } from '@/components/admin/RefreshAdminCounts';
import { deleteMessage, markMessageUnread } from '@/app/admin/actions';
import { db } from '@/lib/db';
import { formatDateTime } from '@/lib/format';
import { getMessageById } from '@/lib/queries';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const message = getMessageById(Number(id));
  return { title: message ? `Message from ${message.name}` : 'Message' };
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default async function AdminMessageDetailPage({ params }: Props) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  const message = getMessageById(numericId);
  if (!message) notFound();

  // Opening a message marks it as read.
  const wasUnread = !message.read;
  if (wasUnread) {
    db.prepare('UPDATE messages SET read = 1 WHERE id = ?').run(numericId);
  }

  const subject = message.subject || 'Project inquiry';
  const replyHref = `mailto:${message.email}?subject=${encodeURIComponent(`Re: ${subject}`)}`;

  return (
    <div className="admin-page">
      {wasUnread ? <RefreshAdminCounts /> : null}
      <Link href="/admin/messages" className="admin-back">
        <ArrowLeft size={15} /> All messages
      </Link>

      <div className="admin-page-head">
        <div>
          <span className="admin-kicker">Message</span>
          <h1>{subject}</h1>
          <p>
            From {message.name} · {formatDateTime(message.createdAt)}
          </p>
        </div>
        <div className="admin-page-head__actions">
          <a href={replyHref} className="abtn abtn--primary">
            <Reply size={16} /> Reply by email
          </a>
          <form action={markMessageUnread.bind(null, message.id)}>
            <button type="submit" className="abtn abtn--ghost">
              <MailOpen size={16} /> Mark as unread
            </button>
          </form>
          <DeleteForm
            action={deleteMessage.bind(null, message.id)}
            redirectTo="/admin/messages"
            confirmText="Delete this message? This cannot be undone."
            className="abtn abtn--danger"
          >
            Delete
          </DeleteForm>
        </div>
      </div>

      <div className="msg-layout">
        <section className="panel msg-view">
          <div className="msg-view__head">
            <span className="msg-avatar msg-avatar--lg">{initialsOf(message.name)}</span>
            <div className="msg-view__from">
              <strong>{message.name}</strong>
              <a href={`mailto:${message.email}`}>{message.email}</a>
            </div>
            <span className="badge badge--read">Read</span>
          </div>
          <div className="msg-view__body">{message.message}</div>
          <div className="msg-view__foot">
            <a href={replyHref} className="abtn abtn--primary">
              <Reply size={16} /> Reply to {message.name}
            </a>
            <span>
              <Mail size={15} /> Replies open in your email app.
            </span>
          </div>
        </section>

        <aside className="panel msg-side">
          <div className="panel__head">
            <div>
              <h2>Message details</h2>
            </div>
          </div>
          <dl className="msg-side__list">
            <div>
              <dt>Name</dt>
              <dd>{message.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${message.email}`}>{message.email}</a>
              </dd>
            </div>
            <div>
              <dt>Subject</dt>
              <dd>{subject}</dd>
            </div>
            <div>
              <dt>Received</dt>
              <dd>{formatDateTime(message.createdAt)}</dd>
            </div>
          </dl>
          <p className="msg-side__note">
            This message is stored in your site database. Deleting it removes it for good, so reply by email first if
            you want to keep the conversation.
          </p>
        </aside>
      </div>
    </div>
  );
}
