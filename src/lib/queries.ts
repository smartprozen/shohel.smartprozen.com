import { db } from './db';
import { DEFAULT_SETTINGS } from './seed-content';
import type { Message, Project, Service, Settings, Skill } from './types';

type ProjectRow = {
  id: number;
  title: string;
  slug: string;
  category: string;
  tagline: string;
  summary: string;
  description: string;
  cover_image: string;
  cover_accent: string;
  live_url: string;
  repo_url: string;
  tech: string;
  featured: number;
  sort_order: number;
  published: number;
  created_at: string;
  updated_at: string;
};

type ServiceRow = {
  id: number;
  title: string;
  description: string;
  icon: string;
  sort_order: number;
  published: number;
};

type SkillRow = { id: number; name: string; category: string; level: number; sort_order: number };

type MessageRow = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: number;
  created_at: string;
};

function mapProject(row: ProjectRow): Project {
  let tech: string[] = [];
  try {
    const parsed = JSON.parse(row.tech);
    if (Array.isArray(parsed)) tech = parsed.filter((t): t is string => typeof t === 'string');
  } catch {
    tech = [];
  }
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    tagline: row.tagline,
    summary: row.summary,
    description: row.description,
    coverImage: row.cover_image,
    coverAccent: row.cover_accent,
    liveUrl: row.live_url,
    repoUrl: row.repo_url,
    tech,
    featured: Boolean(row.featured),
    sortOrder: row.sort_order,
    published: Boolean(row.published),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapService(row: ServiceRow): Service {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    icon: row.icon,
    sortOrder: row.sort_order,
    published: Boolean(row.published),
  };
}

function mapSkill(row: SkillRow): Skill {
  return { id: row.id, name: row.name, category: row.category, level: row.level, sortOrder: row.sort_order };
}

function mapMessage(row: MessageRow): Message {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    subject: row.subject,
    message: row.message,
    read: Boolean(row.read),
    createdAt: row.created_at,
  };
}

export function getSettings(): Settings {
  const settings: Settings = { ...DEFAULT_SETTINGS };
  const rows = db.prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[];
  for (const row of rows) settings[row.key] = row.value;
  return settings;
}

export function getPublishedProjects(): Project[] {
  const rows = db
    .prepare('SELECT * FROM projects WHERE published = 1 ORDER BY sort_order ASC, id DESC')
    .all() as ProjectRow[];
  return rows.map(mapProject);
}

export function getAllProjects(): Project[] {
  const rows = db.prepare('SELECT * FROM projects ORDER BY sort_order ASC, id DESC').all() as ProjectRow[];
  return rows.map(mapProject);
}

export function getProjectBySlug(slug: string): Project | null {
  const row = db.prepare('SELECT * FROM projects WHERE slug = ? AND published = 1').get(slug) as
    | ProjectRow
    | undefined;
  return row ? mapProject(row) : null;
}

export function getProjectById(id: number): Project | null {
  const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(id) as ProjectRow | undefined;
  return row ? mapProject(row) : null;
}

export function getPublishedServices(): Service[] {
  const rows = db
    .prepare('SELECT * FROM services WHERE published = 1 ORDER BY sort_order ASC, id ASC')
    .all() as ServiceRow[];
  return rows.map(mapService);
}

export function getAllServices(): Service[] {
  const rows = db.prepare('SELECT * FROM services ORDER BY sort_order ASC, id ASC').all() as ServiceRow[];
  return rows.map(mapService);
}

export function getSkills(): Skill[] {
  const rows = db.prepare('SELECT * FROM skills ORDER BY sort_order ASC, id ASC').all() as SkillRow[];
  return rows.map(mapSkill);
}

export function getMessages(): Message[] {
  const rows = db.prepare('SELECT * FROM messages ORDER BY created_at DESC, id DESC').all() as MessageRow[];
  return rows.map(mapMessage);
}

export function getMessageById(id: number): Message | null {
  const row = db.prepare('SELECT * FROM messages WHERE id = ?').get(id) as MessageRow | undefined;
  return row ? mapMessage(row) : null;
}

export function getUnreadCount(): number {
  const row = db.prepare('SELECT COUNT(*) AS count FROM messages WHERE read = 0').get() as { count: number };
  return row.count;
}

export function getDashboardStats() {
  const published = db.prepare('SELECT COUNT(*) AS count FROM projects WHERE published = 1').get() as { count: number };
  const totalProjects = db.prepare('SELECT COUNT(*) AS count FROM projects').get() as { count: number };
  const services = db.prepare('SELECT COUNT(*) AS count FROM services WHERE published = 1').get() as { count: number };
  const skills = db.prepare('SELECT COUNT(*) AS count FROM skills').get() as { count: number };
  const messages = db.prepare('SELECT COUNT(*) AS count FROM messages').get() as { count: number };
  const unread = getUnreadCount();
  return {
    publishedProjects: published.count,
    totalProjects: totalProjects.count,
    services: services.count,
    skills: skills.count,
    messages: messages.count,
    unread,
  };
}

