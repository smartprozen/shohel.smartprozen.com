import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ProjectForm } from '@/components/admin/ProjectForm';
import { getAllProjects } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'New project',
};

export default function NewProjectPage() {
  const projects = getAllProjects();
  const nextSort = projects.reduce((max, project) => Math.max(max, project.sortOrder), 0) + 1;

  return (
    <div className="admin-page">
      <Link href="/admin/projects" className="admin-back">
        <ArrowLeft size={15} /> All projects
      </Link>
      <div className="admin-page-head">
        <div>
          <span className="admin-kicker">Projects</span>
          <h1>Add a new project</h1>
          <p>Fill in the details below. You can save it as a draft first and publish it later.</p>
        </div>
      </div>
      <ProjectForm defaultSortOrder={nextSort} />
    </div>
  );
}
