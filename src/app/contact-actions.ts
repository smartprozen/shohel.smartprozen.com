'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { isValidEmail } from '@/lib/auth';
import type { ActionState } from '@/lib/types';

export async function sendMessage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const subject = String(formData.get('subject') || '').trim();
  const message = String(formData.get('message') || '').trim();
  const company = String(formData.get('company') || '').trim();

  // Honeypot field: real visitors never fill it.
  if (company) return { ok: true, message: 'Thanks, your message has been sent.' };

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = 'Please enter your name.';
  if (name.length > 100) fieldErrors.name = 'Name is too long.';
  if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
  if (email.length > 160) fieldErrors.email = 'Email is too long.';
  if (subject.length > 160) fieldErrors.subject = 'Subject is too long.';
  if (message.length < 10) fieldErrors.message = 'Please write at least 10 characters.';
  if (message.length > 5000) fieldErrors.message = 'Message is too long. Keep it under 5000 characters.';

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, error: 'Please check the marked fields.', fieldErrors };
  }

  db.prepare('INSERT INTO messages (name, email, subject, message, read, created_at) VALUES (?, ?, ?, ?, 0, ?)').run(
    name,
    email,
    subject || 'Project inquiry',
    message,
    new Date().toISOString()
  );

  revalidatePath('/admin');
  revalidatePath('/admin/messages');
  return { ok: true, message: 'Thanks, your message is in. I will get back to you soon.' };
}
