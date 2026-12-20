import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/types';
import { ProjectCover } from './ProjectCover';

export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  return (
    <Link href={`/projects/${project.slug}`} className={`work-card ${wide ? 'work-card--wide' : ''}`}>
      <ProjectCover project={project} />
      <div className="work-card__body">
        <div className="work-card__meta">
          <span className="work-card__category">{project.category}</span>
          <span className="work-card__arrow" aria-hidden="true">
            <ArrowUpRight size={20} />
          </span>
        </div>
        <h3 className="work-card__title">{project.title}</h3>
        <p className="work-card__tagline">{project.tagline || project.summary}</p>
        <div className="work-card__footer">
          <ul className="tag-list" aria-label="Tech stack">
            {project.tech.slice(0, 4).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <span className="work-card__more">View project</span>
        </div>
      </div>
    </Link>
  );
}
