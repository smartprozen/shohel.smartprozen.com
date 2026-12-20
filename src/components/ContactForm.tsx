'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { sendMessage } from '@/app/contact-actions';
import type { ActionState } from '@/lib/types';

const initialState: ActionState = { ok: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn--lime contact-form__submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 size={18} className="spin" /> Sending…
        </>
      ) : (
        <>
          Send message <ArrowUpRight size={18} />
        </>
      )}
    </button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(sendMessage, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const errors = state.fieldErrors || {};

  useEffect(() => {
    if (state.ok && state.message) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="contact-form" noValidate>
      {state.ok && state.message ? (
        <div className="form-alert form-alert--ok" role="status">
          <CheckCircle2 size={19} />
          <span>{state.message}</span>
        </div>
      ) : null}
      {!state.ok && state.error ? (
        <div className="form-alert form-alert--error" role="alert">
          <AlertCircle size={19} />
          <span>{state.error}</span>
        </div>
      ) : null}

      <div className="contact-form__row">
        <div className="field">
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Rahim Ahmed"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name ? (
            <span className="field__error" id="contact-name-error">
              {errors.name}
            </span>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          {errors.email ? (
            <span className="field__error" id="contact-email-error">
              {errors.email}
            </span>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor="contact-subject">
          Subject <span className="field__optional">(optional)</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder="What can I help with?"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
        />
        {errors.subject ? (
          <span className="field__error" id="contact-subject-error">
            {errors.subject}
          </span>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Tell me about your project, goal and timeline."
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
        />
        {errors.message ? (
          <span className="field__error" id="contact-message-error">
            {errors.message}
          </span>
        ) : null}
      </div>

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="contact-form__bottom">
        <p>Your details are only used to reply to this message.</p>
        <SubmitButton />
      </div>
    </form>
  );
}
