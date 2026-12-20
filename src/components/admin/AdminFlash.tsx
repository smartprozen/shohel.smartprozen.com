import { CheckCircle2, Trash2 } from 'lucide-react';

export function AdminFlash({ saved, deleted, message }: { saved?: boolean; deleted?: boolean; message?: string }) {
  if (!saved && !deleted) return null;
  return (
    <div className="admin-alert admin-alert--ok" role="status">
      {deleted ? <Trash2 size={17} /> : <CheckCircle2 size={18} />}
      <span>{message || (deleted ? 'Deleted successfully.' : 'Changes saved. The website is up to date.')}</span>
    </div>
  );
}
