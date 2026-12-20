'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// After a message is opened and marked as read, refresh the server layout
// so the unread badge in the sidebar updates.
export function RefreshAdminCounts() {
  const router = useRouter();

  useEffect(() => {
    router.refresh();
  }, [router]);

  return null;
}
