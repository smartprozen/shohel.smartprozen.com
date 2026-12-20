import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { ProjectForm } from '@/components/admin/ProjectForm';
import { getProjectById } from '@/lib/queries';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(Number(id));
  return { title: project ? `Edit ${project.title}` : 'Edit project' };
}

export default async function EditProjectPage({ params }: Props) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) notFound();

  const project = getProjectById(numericId);
  if (!project) notFound();

  return (
    <div className="admin-page">
      <Link href="/admin/projects" className="admin-back">
        <ArrowLeft size={15} /> All projects
      </Link>
      <div className="admin-page-head">
        <div>
          <span className="admin-kicker">Projects</span>
          <h1>Edit project</h1>
          <p>Update the content for {project.title}. Changes go live right after you save.</p>
        </div>
        {project.published ? (
          <div className="admin-page-head__actions">
            <a
              href={`/projects/${project.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="abtn abtn--ghost"
            >
              View project <ExternalLink size={15} />
            </a>
          </div>
        ) : null}
      </div>
      <ProjectForm project={project} />
    </div>
  );
}
