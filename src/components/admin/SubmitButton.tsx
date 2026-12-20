'use client';

import { useFormStatus } from 'react-dom';
import { Loader2 } from 'lucide-react';

export function SubmitButton({
  children,
  pendingText = 'Saving…',
  className = 'abtn abtn--primary',
  confirmText,
}: {
  children: React.ReactNode;
  pendingText?: string;
  className?: string;
  confirmText?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className={className}
      disabled={pending}
      onClick={
        confirmText
          ? (event) => {
              if (!window.confirm(confirmText)) event.preventDefault();
            }
          : undefined
      }
    >
      {pending ? (
        <>
          <Loader2 size={16} className="spin" /> {pendingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}
