import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectCover } from '@/components/ProjectCover';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { paragraphs } from '@/lib/format';
import { getProjectBySlug, getPublishedProjects, getSettings } from '@/lib/queries';

export const dynamic = 'force-dynamic';

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project not found' };
  return {
    title: `${project.title} — Case study`,
    description: project.summary || project.tagline,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const settings = getSettings();
  const otherProjects = getPublishedProjects()
    .filter((item) => item.id !== project.id)
    .slice(0, 2);
  const body = paragraphs(project.description || project.summary);

  return (
    <>
      <SiteHeader logoText={settings.logo_text} siteName={settings.site_name} />

      <main id="top" className="case-page">
        <div className="container">
          <Link href="/#work" className="case-back">
            <ArrowLeft size={16} /> Back to all work
          </Link>

          <header className="case-head">
            <div className="case-head__copy">
              <span className="eyebrow eyebrow--lime">{project.category || 'Case study'}</span>
              <h1 className="case-title">{project.title}</h1>
              <p className="case-tagline">{project.tagline || project.summary}</p>
            </div>
            <div className="case-head__actions">
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--lime">
                  Visit live site <ExternalLink size={17} />
                </a>
              ) : null}
              <a href="/#contact" className="btn btn--ghost">
                Start a similar project <ArrowUpRight size={17} />
              </a>
            </div>
          </header>

          <ProjectCover project={project} large />

          <div className="case-body">
            <article className="case-article">
              <h2>About this project</h2>
              {body.map((part, index) => (
                <p key={index}>{part}</p>
              ))}

              {project.summary ? (
                <div className="case-highlight">
                  <CheckCircle2 size={20} />
                  <div>
                    <strong>In one line</strong>
                    <p>{project.summary}</p>
                  </div>
                </div>
              ) : null}
            </article>

            <aside className="case-side">
              <div className="case-side__card">
                <h3>Project details</h3>
                <dl>
                  <div>
                    <dt>Category</dt>
                    <dd>{project.category || 'Web project'}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>
                      <span className="live-dot" /> Live
                    </dd>
                  </div>
                </dl>

                {project.tech.length > 0 ? (
                  <>
                    <h3>Tech and tools</h3>
                    <ul className="tag-list tag-list--light">
                      {project.tech.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </>
                ) : null}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="case-side__link"
                  >
                    Open {new URL(project.liveUrl.startsWith('http') ? project.liveUrl : `https://${project.liveUrl}`).hostname}
                    <ArrowUpRight size={16} />
                  </a>
                ) : null}
              </div>

              <div className="case-side__cta">
                <span className="case-side__cta-icon">
                  <MessageCircle size={20} />
                </span>
                <h3>Need something like this?</h3>
                <p>Tell me about your idea. I will help you plan and build it.</p>
                <Link href="/#contact" className="btn btn--lime btn--block">
                  Let&apos;s talk <ArrowUpRight size={17} />
                </Link>
              </div>
            </aside>
          </div>

          {otherProjects.length > 0 ? (
            <section className="case-more">
              <div className="case-more__head">
                <h2>More work</h2>
                <Link href="/#work" className="text-link text-link--light">
                  View all projects <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="work-grid work-grid--compact">
                {otherProjects.map((item) => (
                  <ProjectCard key={item.id} project={item} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </main>

      <SiteFooter settings={settings} />
    </>
  );
}
