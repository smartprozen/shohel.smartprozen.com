import type { Metadata } from 'next';
import { AccountForm } from '@/components/admin/AccountForm';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Account',
};

export default async function AdminAccountPage() {
  const admin = await requireAdmin();
  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <span className="admin-kicker">Settings</span>
          <h1>Account</h1>
          <p>Change the name shown in the admin panel, or set a new password.</p>
        </div>
      </div>
      <AccountForm admin={admin} />
    </div>
  );
}
