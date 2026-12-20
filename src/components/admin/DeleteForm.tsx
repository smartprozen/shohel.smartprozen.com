'use client';

export function DeleteForm({
  action,
  redirectTo,
  confirmText,
  className = 'abtn abtn--danger abtn--sm',
  children = 'Delete',
}: {
  action: (formData: FormData) => void | Promise<void>;
  redirectTo?: string;
  confirmText: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <form
      action={action}
      className="inline-form"
      onSubmit={(event) => {
        if (!window.confirm(confirmText)) event.preventDefault();
      }}
    >
      {redirectTo ? <input type="hidden" name="redirectTo" value={redirectTo} /> : null}
      <button type="submit" className={className}>
        {children}
      </button>
    </form>
  );
}
