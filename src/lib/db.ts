import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_SETTINGS, SEED_PROJECTS, SEED_SERVICES, SEED_SKILLS } from './seed-content';

const DB_PATH = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'portfolio.db');

const globalForDb = globalThis as unknown as { portfolioDb?: Database.Database };

function now(): string {
  return new Date().toISOString();
}

function createDb(): Database.Database {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const database = new Database(DB_PATH);
  database.pragma('journal_mode = WAL');
  database.pragma('foreign_keys = ON');

  database.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL DEFAULT '',
      tagline TEXT NOT NULL DEFAULT '',
      summary TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      cover_image TEXT NOT NULL DEFAULT '',
      cover_accent TEXT NOT NULL DEFAULT 'lime',
      live_url TEXT NOT NULL DEFAULT '',
      repo_url TEXT NOT NULL DEFAULT '',
      tech TEXT NOT NULL DEFAULT '[]',
      featured INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      icon TEXT NOT NULL DEFAULT 'code',
      sort_order INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Frontend',
      level INTEGER NOT NULL DEFAULT 80,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      read INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
  `);

  seed(database);
  return database;
}

function seed(database: Database.Database) {
  const stamp = now();

  const adminCount = database.prepare('SELECT COUNT(*) AS count FROM admins').get() as { count: number };
  if (adminCount.count === 0) {
    database
      .prepare('INSERT INTO admins (email, name, password_hash, created_at, updated_at) VALUES (?, ?, ?, ?, ?)')
      .run('smartprozen@gmail.com', 'Mohammed Shohel', 'd14e5e1ca8ed29248cd94109e737d439:7ebe00d34ae6518b811ca79f56d041a55b58cfda3bad1294ba82fc516072d95ca700b41a25706ac4143cf7883a417371fde66369cb44956fa03afc0fac6c8660', stamp, stamp);
  }

  const insertSetting = database.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
  const insertSettings = database.transaction(() => {
    for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) insertSetting.run(key, value);
  });
  insertSettings();

  const projectCount = database.prepare('SELECT COUNT(*) AS count FROM projects').get() as { count: number };
  if (projectCount.count === 0) {
    const insertProject = database.prepare(`
      INSERT INTO projects
        (title, slug, category, tagline, summary, description, cover_image, cover_accent, live_url, repo_url, tech, featured, sort_order, published, created_at, updated_at)
      VALUES
        (@title, @slug, @category, @tagline, @summary, @description, @coverImage, @coverAccent, @liveUrl, @repoUrl, @tech, @featured, @sortOrder, @published, @createdAt, @updatedAt)
    `);
    const insertAll = database.transaction(() => {
      for (const project of SEED_PROJECTS) {
        insertProject.run({
          ...project,
          tech: JSON.stringify(project.tech),
          featured: project.featured ? 1 : 0,
          published: project.published ? 1 : 0,
          createdAt: stamp,
          updatedAt: stamp,
        });
      }
    });
    insertAll();
  }

  const serviceCount = database.prepare('SELECT COUNT(*) AS count FROM services').get() as { count: number };
  if (serviceCount.count === 0) {
    const insertService = database.prepare(
      'INSERT INTO services (title, description, icon, sort_order, published) VALUES (?, ?, ?, ?, ?)'
    );
    const insertAll = database.transaction(() => {
      for (const service of SEED_SERVICES) {
        insertService.run(service.title, service.description, service.icon, service.sortOrder, service.published ? 1 : 0);
      }
    });
    insertAll();
  }

  const skillCount = database.prepare('SELECT COUNT(*) AS count FROM skills').get() as { count: number };
  if (skillCount.count === 0) {
    const insertSkill = database.prepare(
      'INSERT INTO skills (name, category, level, sort_order) VALUES (?, ?, ?, ?)'
    );
    const insertAll = database.transaction(() => {
      for (const skill of SEED_SKILLS) insertSkill.run(skill.name, skill.category, skill.level, skill.sortOrder);
    });
    insertAll();
  }
}

export const db: Database.Database = globalForDb.portfolioDb ?? createDb();

if (process.env.NODE_ENV !== 'production') globalForDb.portfolioDb = db;
