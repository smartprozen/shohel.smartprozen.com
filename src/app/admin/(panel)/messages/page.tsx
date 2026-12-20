import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Inbox } from 'lucide-react';
import { AdminFlash } from '@/components/admin/AdminFlash';
import { formatDate, formatTimeAgo } from '@/lib/format';
import { getMessages } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Messages',
};

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default async function AdminMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ deleted?: string }>;
}) {
  const { deleted } = await searchParams;
  const messages = getMessages();
  const unread = messages.filter((message) => !message.read).length;

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <span className="admin-kicker">Inbox</span>
          <h1>Messages</h1>
          <p>
            {messages.length === 0
              ? 'Inquiries from the contact form on your website will appear here.'
              : `${messages.length} message${messages.length === 1 ? '' : 's'} in total · ${unread} unread`}
          </p>
        </div>
      </div>

      <AdminFlash deleted={deleted === '1'} message="Message deleted." />

      {messages.length === 0 ? (
        <div className="panel">
          <div className="empty-state">
            <span className="empty-state__icon">
              <Inbox size={22} />
            </span>
            <h3>Your inbox is empty</h3>
            <p>When a visitor fills in the contact form, the message lands here. Try sending one from your website to see it work.</p>
          </div>
        </div>
      ) : (
        <div className="panel table-panel">
          <div className="table-scroll">
            <table className="admin-table admin-table--messages">
              <thead>
                <tr>
                  <th>From</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Received</th>
                  <th className="th-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((message) => (
                  <tr key={message.id} className={message.read ? '' : 'row-unread'}>
                    <td>
                      <div className="table-person">
                        <span className="msg-avatar">{initialsOf(message.name)}</span>
                        <div>
                          <Link href={`/admin/messages/${message.id}`} className="table-title">
                            {message.name}
                          </Link>
                          <small>{message.email}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="msg-cell">
                        <Link href={`/admin/messages/${message.id}`}>{message.subject || 'Project inquiry'}</Link>
                        <p>{message.message}</p>
                      </div>
                    </td>
                    <td>
                      {message.read ? (
                        <span className="badge badge--read">Read</span>
                      ) : (
                        <span className="badge badge--new">New</span>
                      )}
                    </td>
                    <td>
                      <span className="table-date">{formatTimeAgo(message.createdAt)}</span>
                      <small className="table-date-full">{formatDate(message.createdAt)}</small>
                    </td>
                    <td>
                      <div className="table-actions">
                        <Link href={`/admin/messages/${message.id}`} className="abtn abtn--ghost abtn--sm">
                          Open <ArrowRight size={14} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
