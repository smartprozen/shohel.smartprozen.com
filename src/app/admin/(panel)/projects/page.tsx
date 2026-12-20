import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, Pencil, Plus } from 'lucide-react';
import { AdminFlash } from '@/components/admin/AdminFlash';
import { DeleteForm } from '@/components/admin/DeleteForm';
import { deleteProject } from '@/app/admin/actions';
import { getAllProjects } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Projects',
};

const ACCENTS = new Set(['lime', 'green', 'amber', 'berry', 'sky', 'violet']);

function initialsOf(title: string): string {
  const words = title.split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'P';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export default async function AdminProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const { saved, deleted } = await searchParams;
  const projects = getAllProjects();

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <span className="admin-kicker">Content</span>
          <h1>Projects</h1>
          <p>Add, edit and organise the work shown on your portfolio.</p>
        </div>
        <div className="admin-page-head__actions">
          <Link href="/admin/projects/new" className="abtn abtn--primary">
            <Plus size={16} /> New project
          </Link>
        </div>
      </div>

      <AdminFlash saved={saved === '1'} deleted={deleted === '1'} />

      {projects.length === 0 ? (
        <div className="panel empty-panel">
          <div className="empty-state">
            <h3>No projects yet</h3>
            <p>Add your first project. It will show in the Selected work section of your website.</p>
            <Link href="/admin/projects/new" className="abtn abtn--primary">
              <Plus size={16} /> Add your first project
            </Link>
          </div>
        </div>
      ) : (
        <div className="panel table-panel">
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Order</th>
                  <th className="th-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => {
                  const accent = ACCENTS.has(project.coverAccent) ? project.coverAccent : 'lime';
                  return (
                    <tr key={project.id}>
                      <td>
                        <div className="table-project">
                          <div className={`admin-thumb accent-${accent}`}>
                            {project.coverImage ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={project.coverImage} alt="" />
                            ) : (
                              <span>{initialsOf(project.title)}</span>
                            )}
                          </div>
                          <div>
                            <Link href={`/admin/projects/${project.id}`} className="table-title">
                              {project.title}
                            </Link>
                            <small>/projects/{project.slug}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="table-muted">{project.category || '—'}</span>
                      </td>
                      <td>
                        <div className="badge-row">
                          {project.published ? (
                            <span className="badge badge--live">Published</span>
                          ) : (
                            <span className="badge badge--draft">Draft</span>
                          )}
                          {project.featured ? <span className="badge badge--featured">Featured</span> : null}
                        </div>
                      </td>
                      <td>{project.sortOrder}</td>
                      <td>
                        <div className="table-actions">
                          <Link href={`/admin/projects/${project.id}`} className="abtn abtn--ghost abtn--sm">
                            <Pencil size={14} /> Edit
                          </Link>
                          {project.published ? (
                            <a
                              href={`/projects/${project.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="abtn abtn--ghost abtn--sm abtn--icon"
                              aria-label={`View ${project.title} on the website`}
                              title="View on website"
                            >
                              <ExternalLink size={14} />
                            </a>
                          ) : null}
                          <DeleteForm
                            action={deleteProject.bind(null, project.id)}
                            confirmText={`Delete "${project.title}"? This cannot be undone.`}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
