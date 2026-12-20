import type { Project } from '@/lib/types';

const ACCENTS = new Set(['lime', 'green', 'amber', 'berry', 'sky', 'violet']);

function initials(title: string): string {
  const words = title
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'P';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function domainOf(url: string): string {
  if (!url) return 'portfolio';
  try {
    return new URL(url.startsWith('http') ? url : `https://${url}`).hostname.replace(/^www\./, '');
  } catch {
    return 'portfolio';
  }
}

export function ProjectCover({ project, large = false }: { project: Project; large?: boolean }) {
  const accent = ACCENTS.has(project.coverAccent) ? project.coverAccent : 'lime';
  return (
    <div className={`pcover accent-${accent} ${large ? 'pcover--large' : ''}`}>
      <span className="pcover__orb" aria-hidden="true" />
      <span className="pcover__ring" aria-hidden="true" />
      <span className="pcover__ghost" aria-hidden="true">
        {initials(project.title)}
      </span>

      <div className="pcover__window">
        <div className="pcover__chrome">
          <span className="pcover__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="pcover__url">{domainOf(project.liveUrl)}</span>
        </div>
        <div className="pcover__page">
          <div className="pcover__brand">
            {project.coverImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={project.coverImage} alt={`${project.title} logo`} />
            ) : (
              <span className="pcover__mark">{initials(project.title)}</span>
            )}
          </div>
          <div className="pcover__copy">
            <span className="pcover__kicker">{project.category || 'Project'}</span>
            <strong>{project.title}</strong>
            <span className="pcover__line" />
            <span className="pcover__line pcover__line--short" />
          </div>
          <span className="pcover__cta">Live site ↗</span>
        </div>
      </div>
    </div>
  );
}
