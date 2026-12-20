'use client';

import { useActionState, useRef, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, ImageIcon, Loader2, Save, Trash2, Upload } from 'lucide-react';
import { saveProject } from '@/app/admin/actions';
import { slugify } from '@/lib/format';
import type { ActionState, Project } from '@/lib/types';
import { SubmitButton } from './SubmitButton';

const ACCENT_OPTIONS = [
  { value: 'lime', label: 'Lime' },
  { value: 'green', label: 'Emerald' },
  { value: 'amber', label: 'Amber' },
  { value: 'berry', label: 'Berry' },
  { value: 'sky', label: 'Sky' },
  { value: 'violet', label: 'Violet' },
];

const initialState: ActionState = { ok: false };

export function ProjectForm({ project, defaultSortOrder = 1 }: { project?: Project; defaultSortOrder?: number }) {
  const [state, formAction] = useActionState(saveProject, initialState);
  const [title, setTitle] = useState(project?.title || '');
  const [slug, setSlug] = useState(project?.slug || '');
  const [slugTouched, setSlugTouched] = useState(Boolean(project?.slug));
  const [accent, setAccent] = useState(project?.coverAccent || 'lime');
  const [coverUrl, setCoverUrl] = useState(project?.coverImage || '');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const errors = state.fieldErrors || {};

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setUploading(true);
    try {
      const body = new FormData();
      body.append('file', file);
      const response = await fetch('/api/admin/upload', { method: 'POST', body });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) throw new Error(data.error || 'Upload failed. Try again.');
      setCoverUrl(data.url);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Upload failed. Try again.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  const accentLabel = ACCENT_OPTIONS.some((item) => item.value === accent) ? accent : 'lime';

  return (
    <form action={formAction} className="admin-form">
      <input type="hidden" name="id" value={project?.id ?? 0} />
      <input type="hidden" name="coverImage" value={coverUrl} />

      {state.error ? (
        <div className="admin-alert admin-alert--error" role="alert">
          <AlertCircle size={18} />
          <span>{state.error}</span>
        </div>
      ) : null}

      <section className="form-card">
        <div className="form-card__head">
          <h2>Project details</h2>
          <p>The text here appears on the work card and the project page.</p>
        </div>
        <div className="form-card__body">
          <div className="form-grid">
            <div className="admin-field">
              <label htmlFor="project-title">Project title</label>
              <input
                id="project-title"
                name="title"
                type="text"
                value={title}
                onChange={(event) => {
                  const value = event.target.value;
                  setTitle(value);
                  if (!slugTouched) setSlug(slugify(value));
                }}
                placeholder="e.g. Crush Cafe"
                required
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'project-title-error' : undefined}
              />
              {errors.title ? (
                <span className="field-error" id="project-title-error">
                  {errors.title}
                </span>
              ) : null}
            </div>

            <div className="admin-field">
              <label htmlFor="project-slug">URL slug</label>
              <input
                id="project-slug"
                name="slug"
                type="text"
                value={slug}
                onChange={(event) => {
                  setSlug(event.target.value);
                  setSlugTouched(true);
                }}
                placeholder="crush-cafe"
                aria-invalid={Boolean(errors.slug)}
                aria-describedby={errors.slug ? 'project-slug-error' : 'project-slug-hint'}
              />
              {errors.slug ? (
                <span className="field-error" id="project-slug-error">
                  {errors.slug}
                </span>
              ) : (
                <span className="form-hint" id="project-slug-hint">
                  /projects/{slugify(slug || title) || 'your-project'}
                </span>
              )}
            </div>

            <div className="admin-field">
              <label htmlFor="project-category">Category</label>
              <input
                id="project-category"
                name="category"
                type="text"
                defaultValue={project?.category || ''}
                placeholder="e.g. E-commerce · Online shop"
                aria-invalid={Boolean(errors.category)}
              />
              {errors.category ? <span className="field-error">{errors.category}</span> : null}
            </div>

            <div className="admin-field">
              <label htmlFor="project-sort">Sort order</label>
              <input
                id="project-sort"
                name="sortOrder"
                type="number"
                min={-9999}
                max={9999}
                defaultValue={project?.sortOrder ?? defaultSortOrder}
              />
              <span className="form-hint">Lower numbers show first.</span>
            </div>

            <div className="admin-field admin-field--full">
              <label htmlFor="project-tagline">Tagline</label>
              <input
                id="project-tagline"
                name="tagline"
                type="text"
                defaultValue={project?.tagline || ''}
                placeholder="One clear sentence about the project."
                aria-invalid={Boolean(errors.tagline)}
              />
              {errors.tagline ? <span className="field-error">{errors.tagline}</span> : null}
            </div>

            <div className="admin-field admin-field--full">
              <label htmlFor="project-summary">Card summary</label>
              <textarea
                id="project-summary"
                name="summary"
                rows={3}
                defaultValue={project?.summary || ''}
                placeholder="A short paragraph for the project page highlight box."
                aria-invalid={Boolean(errors.summary)}
              />
              {errors.summary ? <span className="field-error">{errors.summary}</span> : null}
            </div>

            <div className="admin-field admin-field--full">
              <label htmlFor="project-description">Full description</label>
              <textarea
                id="project-description"
                name="description"
                rows={10}
                defaultValue={project?.description || ''}
                placeholder="Tell the story: the goal, what you built and how it works."
                aria-invalid={Boolean(errors.description)}
                aria-describedby="project-description-hint"
              />
              {errors.description ? (
                <span className="field-error">{errors.description}</span>
              ) : (
                <span className="form-hint" id="project-description-hint">
                  Separate paragraphs with a blank line.
                </span>
              )}
            </div>

            <div className="admin-field">
              <label htmlFor="project-live">Live site URL</label>
              <input
                id="project-live"
                name="liveUrl"
                type="text"
                defaultValue={project?.liveUrl || ''}
                placeholder="https://example.com"
                aria-invalid={Boolean(errors.liveUrl)}
              />
              {errors.liveUrl ? <span className="field-error">{errors.liveUrl}</span> : null}
            </div>

            <div className="admin-field">
              <label htmlFor="project-repo">
                Code repository URL <span className="label-optional">(optional)</span>
              </label>
              <input
                id="project-repo"
                name="repoUrl"
                type="text"
                defaultValue={project?.repoUrl || ''}
                placeholder="https://github.com/you/project"
                aria-invalid={Boolean(errors.repoUrl)}
              />
              {errors.repoUrl ? <span className="field-error">{errors.repoUrl}</span> : null}
            </div>

            <div className="admin-field admin-field--full">
              <label htmlFor="project-tech">Tech and tools</label>
              <input
                id="project-tech"
                name="tech"
                type="text"
                defaultValue={project?.tech.join(', ') || ''}
                placeholder="Laravel, MySQL, Responsive UI"
                aria-describedby="project-tech-hint"
              />
              <span className="form-hint" id="project-tech-hint">
                Separate each item with a comma. Up to 14 items.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="form-card">
        <div className="form-card__head">
          <h2>Cover and display</h2>
          <p>Choose the cover colour, upload an optional logo or image, and control where the project shows.</p>
        </div>
        <div className="form-card__body">
          <div className="form-grid">
            <div className="admin-field">
              <label htmlFor="project-accent">Cover colour</label>
              <select
                id="project-accent"
                name="coverAccent"
                value={accentLabel}
                onChange={(event) => setAccent(event.target.value)}
              >
                {ACCENT_OPTIONS.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              <span className="form-hint">Used behind the project preview card.</span>
            </div>

            <div className="admin-field">
              <span className="admin-label">Visibility</span>
              <div className="check-row check-row--boxed">
                <label className="check">
                  <input type="checkbox" name="published" defaultChecked={project ? project.published : true} />
                  <span>
                    <strong>Published</strong>
                    <small>Show on the public site</small>
                  </span>
                </label>
                <label className="check">
                  <input type="checkbox" name="featured" defaultChecked={project ? project.featured : false} />
                  <span>
                    <strong>Featured</strong>
                    <small>Mark as a highlighted project</small>
                  </span>
                </label>
              </div>
            </div>

            <div className="admin-field admin-field--full">
              <span className="admin-label">Cover image</span>
              <div className="cover-editor">
                <div className={`cover-preview accent-${accentLabel}`}>
                  {coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={coverUrl} alt="Cover preview" />
                  ) : (
                    <span className="cover-preview__empty">
                      <ImageIcon size={22} />
                      No image
                    </span>
                  )}
                </div>
                <div className="cover-editor__controls">
                  <div className="cover-editor__buttons">
                    <label
                      htmlFor="cover-file"
                      className={`abtn abtn--ghost abtn--sm ${uploading ? 'is-disabled' : ''}`}
                      aria-disabled={uploading}
                    >
                      {uploading ? <Loader2 size={15} className="spin" /> : <Upload size={15} />}
                      {uploading ? 'Uploading…' : coverUrl ? 'Replace image' : 'Upload image'}
                    </label>
                    <input
                      ref={fileRef}
                      id="cover-file"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      onChange={handleUpload}
                      disabled={uploading}
                    />
                    {coverUrl ? (
                      <button
                        type="button"
                        className="abtn abtn--danger abtn--sm"
                        onClick={() => {
                          setCoverUrl('');
                          setUploadError('');
                        }}
                      >
                        <Trash2 size={15} /> Remove
                      </button>
                    ) : null}
                  </div>
                  <p className="form-hint">
                    PNG, JPG or WebP, up to 4 MB. A square logo works best. With no image, the project initials
                    appear in the cover card.
                  </p>
                  {uploadError ? (
                    <p className="field-error" role="alert">
                      {uploadError}
                    </p>
                  ) : null}
                </div>
              </div>
              {errors.coverImage ? <span className="field-error">{errors.coverImage}</span> : null}
            </div>
          </div>
        </div>
        <div className="form-card__actions">
          <Link href="/admin/projects" className="abtn abtn--ghost">
            Cancel
          </Link>
          <SubmitButton>
            <Save size={16} /> {project ? 'Save changes' : 'Create project'}
          </SubmitButton>
        </div>
      </section>
    </form>
  );
}
