import type { Metadata } from 'next';
import { AdminShell } from '@/components/admin/AdminShell';
import { requireAdmin } from '@/lib/auth';
import { getUnreadCount } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: {
    default: 'Overview',
    template: '%s · Admin',
  },
};

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  const unread = getUnreadCount();
  return (
    <AdminShell admin={admin} unread={unread}>
      {children}
    </AdminShell>
  );
}
