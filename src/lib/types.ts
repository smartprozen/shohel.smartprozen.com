export type Admin = {
  id: number;
  email: string;
  name: string;
  createdAt: string;
};

export type Project = {
  id: number;
  title: string;
  slug: string;
  category: string;
  tagline: string;
  summary: string;
  description: string;
  coverImage: string;
  coverAccent: string;
  liveUrl: string;
  repoUrl: string;
  tech: string[];
  featured: boolean;
  sortOrder: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Service = {
  id: number;
  title: string;
  description: string;
  icon: string;
  sortOrder: number;
  published: boolean;
};

export type Skill = {
  id: number;
  name: string;
  category: string;
  level: number;
  sortOrder: number;
};

export type Message = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export type Settings = Record<string, string>;

export type ActionState = {
  ok: boolean;
  error?: string;
  message?: string;
  fieldErrors?: Record<string, string>;
};
