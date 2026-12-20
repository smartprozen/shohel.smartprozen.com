'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createSession, destroySession, getCurrentAdmin, hashPassword, verifyPassword } from '@/lib/auth';
import { db } from '@/lib/db';
import { clamp, normalizeUrl, slugify, splitList } from '@/lib/format';
import { COVER_ACCENTS, DEFAULT_SETTINGS, SERVICE_ICONS } from '@/lib/seed-content';
import type { ActionState } from '@/lib/types';

const ACCENTS: Set<string> = new Set(COVER_ACCENTS.map((item) => item.value));
const ICONS: Set<string> = new Set(SERVICE_ICONS.map((item) => item.value));
const SORT_MIN = -9999;
const SORT_MAX = 9999;

async function guard() {
  const admin = await getCurrentAdmin();
  if (!admin) throw new Error('Unauthorized');
  return admin;
}

function now(): string {
  return new Date().toISOString();
}

function safeRedirectTarget(value: FormDataEntryValue | null): string {
  const target = String(value || '');
  return target.startsWith('/admin') ? target : '';
}

function refreshPublic(slug?: string) {
  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/admin/projects');
  if (slug) revalidatePath(`/projects/${slug}`);
}

/* ------------------------------------------------------------------ */
/* Auth                                                                */
/* ------------------------------------------------------------------ */

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');

  if (!email || !password) return { ok: false, error: 'Please enter your email and password.' };

  const admin = db.prepare('SELECT id, email, password_hash FROM admins WHERE lower(email) = ?').get(email) as
    | { id: number; email: string; password_hash: string }
    | undefined;

  if (!admin || !verifyPassword(password, admin.password_hash)) {
    return { ok: false, error: 'Email or password is not correct.' };
  }

  await createSession(admin.id);
  redirect('/admin');
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect('/admin/login');
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export async function saveProject(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await guard();

  const id = Number(formData.get('id') || 0);
  const title = String(formData.get('title') || '').trim();
  const rawSlug = String(formData.get('slug') || '').trim();
  const category = String(formData.get('category') || '').trim();
  const tagline = String(formData.get('tagline') || '').trim();
  const summary = String(formData.get('summary') || '').trim();
  const description = String(formData.get('description') || '').replace(/\r\n/g, '\n').trim();
  const coverImage = String(formData.get('coverImage') || '').trim();
  const coverAccent = String(formData.get('coverAccent') || 'lime');
  const rawLiveUrl = String(formData.get('liveUrl') || '').trim();
  const rawRepoUrl = String(formData.get('repoUrl') || '').trim();
  const tech = splitList(String(formData.get('tech') || '')).slice(0, 14);
  const featured = formData.get('featured') === 'on';
  const published = formData.get('published') === 'on';
  const sortOrder = clamp(Number(formData.get('sortOrder') || 0) || 0, SORT_MIN, SORT_MAX);

  const errors: Record<string, string> = {};
  if (title.length < 2) errors.title = 'Title must be at least 2 characters.';
  if (title.length > 120) errors.title = 'Title must be under 120 characters.';
  if (category.length > 80) errors.category = 'Category is too long.';
  if (tagline.length > 180) errors.tagline = 'Tagline must be under 180 characters.';
  if (summary.length > 600) errors.summary = 'Summary must be under 600 characters.';
  if (description.length > 8000) errors.description = 'Description is too long.';

  const slug = slugify(rawSlug || title);
  if (!slug) errors.slug = 'Enter a slug using letters, numbers and dashes.';

  if (coverImage && !/^(\/uploads\/|\/projects\/|https?:\/\/)/i.test(coverImage)) {
    errors.coverImage = 'Cover image must be an uploaded file or an https link.';
  }

  const liveUrl = rawLiveUrl ? normalizeUrl(rawLiveUrl) : '';
  if (liveUrl && !/^https?:\/\//i.test(liveUrl)) errors.liveUrl = 'Enter a full link, such as https://example.com.';
  const repoUrl = rawRepoUrl ? normalizeUrl(rawRepoUrl) : '';
  if (repoUrl && !/^https?:\/\//i.test(repoUrl)) errors.repoUrl = 'Enter a full link, such as https://github.com/you/repo.';

  if (!ACCENTS.has(coverAccent)) errors.coverAccent = 'Pick a valid cover colour.';

  if (slug) {
    const existing = db.prepare('SELECT id FROM projects WHERE slug = ?').get(slug) as { id: number } | undefined;
    if (existing && existing.id !== id) errors.slug = 'This slug is already used by another project.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, error: 'Please fix the marked fields and try again.', fieldErrors: errors };
  }

  const stamp = now();
  if (id > 0) {
    const exists = db.prepare('SELECT id FROM projects WHERE id = ?').get(id);
    if (!exists) return { ok: false, error: 'This project no longer exists.' };

    db.prepare(
      `UPDATE projects SET
        title = ?, slug = ?, category = ?, tagline = ?, summary = ?, description = ?,
        cover_image = ?, cover_accent = ?, live_url = ?, repo_url = ?, tech = ?,
        featured = ?, sort_order = ?, published = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      title,
      slug,
      category,
      tagline,
      summary,
      description,
      coverImage,
      coverAccent,
      liveUrl,
      repoUrl,
      JSON.stringify(tech),
      featured ? 1 : 0,
      sortOrder,
      published ? 1 : 0,
      stamp,
      id
    );
  } else {
    db.prepare(
      `INSERT INTO projects
        (title, slug, category, tagline, summary, description, cover_image, cover_accent, live_url, repo_url, tech, featured, sort_order, published, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      title,
      slug,
      category,
      tagline,
      summary,
      description,
      coverImage,
      coverAccent,
      liveUrl,
      repoUrl,
      JSON.stringify(tech),
      featured ? 1 : 0,
      sortOrder,
      published ? 1 : 0,
      stamp,
      stamp
    );
  }

  refreshPublic(slug);
  redirect('/admin/projects?saved=1');
}

export async function deleteProject(id: number, formData: FormData): Promise<void> {
  await guard();
  const row = db.prepare('SELECT slug FROM projects WHERE id = ?').get(id) as { slug: string } | undefined;
  db.prepare('DELETE FROM projects WHERE id = ?').run(id);
  refreshPublic(row?.slug);
  const target = safeRedirectTarget(formData.get('redirectTo'));
  if (target) redirect(`${target}?deleted=1`);
  redirect('/admin/projects?deleted=1');
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export async function saveService(formData: FormData): Promise<void> {
  await guard();
  const id = Number(formData.get('id') || 0);
  const title = String(formData.get('title') || '').trim().slice(0, 120);
  const description = String(formData.get('description') || '').trim().slice(0, 800);
  const rawIcon = String(formData.get('icon') || 'code');
  const icon = ICONS.has(rawIcon) ? rawIcon : 'code';
  const sortOrder = clamp(Number(formData.get('sortOrder') || 0) || 0, SORT_MIN, SORT_MAX);
  const published = formData.get('published') === 'on';

  if (title.length < 2) return;

  if (id > 0) {
    db.prepare(
      'UPDATE services SET title = ?, description = ?, icon = ?, sort_order = ?, published = ? WHERE id = ?'
    ).run(title, description, icon, sortOrder, published ? 1 : 0, id);
  } else {
    db.prepare('INSERT INTO services (title, description, icon, sort_order, published) VALUES (?, ?, ?, ?, ?)').run(
      title,
      description,
      icon,
      sortOrder,
      published ? 1 : 0
    );
  }

  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/admin/services');
  redirect('/admin/services?saved=1');
}

export async function deleteService(id: number, formData: FormData): Promise<void> {
  await guard();
  db.prepare('DELETE FROM services WHERE id = ?').run(id);
  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/admin/services');
  const target = safeRedirectTarget(formData.get('redirectTo'));
  if (target) redirect(target);
  redirect('/admin/services?deleted=1');
}

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export async function saveSkill(formData: FormData): Promise<void> {
  await guard();
  const id = Number(formData.get('id') || 0);
  const name = String(formData.get('name') || '').trim().slice(0, 60);
  const category = String(formData.get('category') || '').trim().slice(0, 60) || 'Frontend';
  const level = clamp(Number(formData.get('level') || 80) || 80, 0, 100);
  const sortOrder = clamp(Number(formData.get('sortOrder') || 0) || 0, SORT_MIN, SORT_MAX);

  if (name.length < 1) return;

  if (id > 0) {
    db.prepare('UPDATE skills SET name = ?, category = ?, level = ?, sort_order = ? WHERE id = ?').run(
      name,
      category,
      level,
      sortOrder,
      id
    );
  } else {
    db.prepare('INSERT INTO skills (name, category, level, sort_order) VALUES (?, ?, ?, ?)').run(
      name,
      category,
      level,
      sortOrder
    );
  }

  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/admin/skills');
  redirect('/admin/skills?saved=1');
}

export async function deleteSkill(id: number, formData: FormData): Promise<void> {
  await guard();
  db.prepare('DELETE FROM skills WHERE id = ?').run(id);
  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/admin/skills');
  const target = safeRedirectTarget(formData.get('redirectTo'));
  if (target) redirect(target);
  redirect('/admin/skills?deleted=1');
}

/* ------------------------------------------------------------------ */
/* Site settings                                                       */
/* ------------------------------------------------------------------ */

const URL_KEYS = new Set(['social_github', 'social_linkedin', 'social_facebook', 'social_youtube']);

export async function saveSettings(formData: FormData): Promise<void> {
  await guard();
  const upsert = db.prepare(
    'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value'
  );

  const saveAll = db.transaction(() => {
    for (const key of Object.keys(DEFAULT_SETTINGS)) {
      if (!formData.has(key)) continue;
      let value = String(formData.get(key) || '')
        .replace(/\r\n/g, '\n')
        .trim()
        .slice(0, 8000);
      if (URL_KEYS.has(key) && value) {
        const url = normalizeUrl(value);
        value = /^https?:\/\//i.test(url) ? url : '';
      }
      upsert.run(key, value);
    }
  });
  saveAll();

  revalidatePath('/', 'layout');
  redirect('/admin/settings?saved=1');
}

/* ------------------------------------------------------------------ */
/* Messages                                                            */
/* ------------------------------------------------------------------ */

export async function markMessageUnread(id: number): Promise<void> {
  await guard();
  db.prepare('UPDATE messages SET read = 0 WHERE id = ?').run(id);
  revalidatePath('/admin');
  revalidatePath('/admin/messages');
  redirect('/admin/messages');
}

export async function deleteMessage(id: number, formData: FormData): Promise<void> {
  await guard();
  db.prepare('DELETE FROM messages WHERE id = ?').run(id);
  revalidatePath('/admin');
  revalidatePath('/admin/messages');
  const target = safeRedirectTarget(formData.get('redirectTo'));
  if (target) redirect(target);
  redirect('/admin/messages?deleted=1');
}

/* ------------------------------------------------------------------ */
/* Account                                                             */
/* ------------------------------------------------------------------ */

export async function updateAccount(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await guard();
  const name = String(formData.get('name') || '').trim();
  const currentPassword = String(formData.get('currentPassword') || '');
  const newPassword = String(formData.get('newPassword') || '');
  const confirmPassword = String(formData.get('confirmPassword') || '');

  if (name.length < 2) return { ok: false, error: 'Name must be at least 2 characters.' };
  if (name.length > 80) return { ok: false, error: 'Name must be under 80 characters.' };

  const row = db.prepare('SELECT password_hash FROM admins WHERE id = ?').get(admin.id) as
    | { password_hash: string }
    | undefined;
  if (!row) return { ok: false, error: 'Account not found.' };

  const wantsPassword = Boolean(currentPassword || newPassword || confirmPassword);
  let nextHash = row.password_hash;

  if (wantsPassword) {
    if (!verifyPassword(currentPassword, row.password_hash)) {
      return { ok: false, error: 'Current password is not correct.' };
    }
    if (newPassword.length < 8) return { ok: false, error: 'New password must be at least 8 characters.' };
    if (newPassword.length > 128) return { ok: false, error: 'New password is too long.' };
    if (newPassword !== confirmPassword) return { ok: false, error: 'The new passwords do not match.' };
    if (newPassword === currentPassword) return { ok: false, error: 'Choose a password that is different from the current one.' };
    nextHash = hashPassword(newPassword);
  }

  db.prepare('UPDATE admins SET name = ?, password_hash = ?, updated_at = ? WHERE id = ?').run(
    name,
    nextHash,
    now(),
    admin.id
  );

  revalidatePath('/admin');
  revalidatePath('/admin/account');
  return {
    ok: true,
    message: wantsPassword ? 'Your name and password are updated.' : 'Your name is updated.',
  };
}
