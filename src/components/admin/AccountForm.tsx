'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle2, KeyRound, Save, UserRound } from 'lucide-react';
import { updateAccount } from '@/app/admin/actions';
import type { ActionState, Admin } from '@/lib/types';
import { SubmitButton } from './SubmitButton';

const initialState: ActionState = { ok: false };

export function AccountForm({ admin }: { admin: Admin }) {
  const [state, formAction] = useActionState(updateAccount, initialState);
  const router = useRouter();
  const currentRef = useRef<HTMLInputElement>(null);
  const newRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.ok) {
      if (currentRef.current) currentRef.current.value = '';
      if (newRef.current) newRef.current.value = '';
      if (confirmRef.current) confirmRef.current.value = '';
      router.refresh();
    }
  }, [state, router]);

  return (
    <form action={formAction} className="admin-form">
      {state.ok && state.message ? (
        <div className="admin-alert admin-alert--ok" role="status">
          <CheckCircle2 size={18} />
          <span>{state.message}</span>
        </div>
      ) : null}
      {!state.ok && state.error ? (
        <div className="admin-alert admin-alert--error" role="alert">
          <AlertCircle size={18} />
          <span>{state.error}</span>
        </div>
      ) : null}

      <section className="form-card">
        <div className="form-card__head">
          <h2>
            <UserRound size={18} /> Profile
          </h2>
          <p>This name appears in the admin panel.</p>
        </div>
        <div className="form-card__body">
          <div className="form-grid">
            <div className="admin-field">
              <label htmlFor="account-name">Display name</label>
              <input id="account-name" name="name" type="text" defaultValue={admin.name} required autoComplete="name" />
            </div>
            <div className="admin-field">
              <label htmlFor="account-email">Sign-in email</label>
              <input id="account-email" type="email" defaultValue={admin.email} readOnly disabled />
              <span className="form-hint">This is the email address you use to sign in.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="form-card">
        <div className="form-card__head">
          <h2>
            <KeyRound size={18} /> Change password
          </h2>
          <p>Leave these fields empty if you only want to update your name.</p>
        </div>
        <div className="form-card__body">
          <div className="form-grid form-grid--3">
            <div className="admin-field">
              <label htmlFor="account-current">Current password</label>
              <input
                ref={currentRef}
                id="account-current"
                name="currentPassword"
                type="password"
                autoComplete="current-password"
                placeholder="Only needed for a new password"
              />
            </div>
            <div className="admin-field">
              <label htmlFor="account-new">New password</label>
              <input
                ref={newRef}
                id="account-new"
                name="newPassword"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
              />
            </div>
            <div className="admin-field">
              <label htmlFor="account-confirm">Confirm new password</label>
              <input
                ref={confirmRef}
                id="account-confirm"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Type it again"
              />
            </div>
          </div>
        </div>
        <div className="form-card__actions">
          <SubmitButton>
            <Save size={16} /> Save account
          </SubmitButton>
        </div>
      </section>
    </form>
  );
}
