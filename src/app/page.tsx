import type { Metadata } from 'next';
import { ArrowDownRight, ArrowUpRight, Check, Code2, Database, Layers, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { ProjectCard } from '@/components/ProjectCard';
import { ServiceIcon } from '@/components/ServiceIcon';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { phoneHref, whatsappHref } from '@/lib/format';
import { getPublishedProjects, getPublishedServices, getSettings, getSkills } from '@/lib/queries';
import type { Skill } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSettings();
  return {
    title: settings.meta_title || `${settings.site_name} — ${settings.role}`,
    description: settings.meta_description || settings.hero_description,
  };
}

function groupSkills(skills: Skill[]) {
  const groups: { category: string; items: Skill[] }[] = [];
  for (const skill of skills) {
    let group = groups.find((item) => item.category === skill.category);
    if (!group) {
      group = { category: skill.category, items: [] };
      groups.push(group);
    }
    group.items.push(skill);
  }
  return groups;
}

export default function HomePage() {
  const settings = getSettings();
  const projects = getPublishedProjects();
  const services = getPublishedServices();
  const skills = getSkills();
  const skillGroups = groupSkills(skills);
  const techCount = skills.length;

  const emails = [settings.email_primary, settings.email_secondary].filter(Boolean);
  const phones = [settings.phone_primary, settings.phone_secondary].filter(Boolean);
  const facts = settings.about_facts
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const tickerItems = [
    'Next.js',
    'React',
    'Laravel',
    'PHP',
    'MySQL',
    'SQLite',
    'Node.js',
    'Flutter',
    'REST APIs',
    'Firebase',
    'E-commerce',
    'CMS',
  ];

  return (
    <>
      <SiteHeader logoText={settings.logo_text} siteName={settings.site_name} />

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="hero__glow" aria-hidden="true" />
          <div className="container hero__grid">
            <div className="hero__copy">
              {settings.availability ? (
                <span className="status-pill">
                  <span className="status-pill__dot" aria-hidden="true" />
                  {settings.availability}
                </span>
              ) : null}

              <h1 className="hero__title">
                {settings.hero_title} <span className="hero__highlight">{settings.hero_highlight}</span>
              </h1>

              <p className="hero__desc">{settings.hero_description}</p>
              {settings.hero_note ? <p className="hero__note">{settings.hero_note}</p> : null}

              <div className="hero__actions">
                <a href="#work" className="btn btn--lime">
                  Explore my work <ArrowDownRight size={18} />
                </a>
                <a href="#contact" className="btn btn--ghost">
                  Start a project <ArrowUpRight size={18} />
                </a>
              </div>

              <dl className="hero__stats">
                <div>
                  <dt>Live products</dt>
                  <dd>{String(projects.length).padStart(2, '0')}</dd>
                </div>
                <div>
                  <dt>Services</dt>
                  <dd>{String(services.length).padStart(2, '0')}</dd>
                </div>
                <div>
                  <dt>Skills and tools</dt>
                  <dd>{String(techCount).padStart(2, '0')}</dd>
                </div>
              </dl>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="hero-art__blob" />
              <div className="hero-art__ring" />

              <div className="code-card">
                <div className="code-card__bar">
                  <span className="code-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="code-card__file">shohel.config.ts</span>
                  <span className="code-card__state">live</span>
                </div>
                <pre className="code-card__code">
                  <code>
                    <span className="c-key">const</span> <span className="c-var">shohel</span>{' '}
                    <span className="c-punc">=</span> <span className="c-punc">{'{'}</span>
                    {'\n'}
                    {'  '}
                    <span className="c-prop">role</span>
                    <span className="c-punc">:</span> <span className="c-str">&apos;Full-stack developer&apos;</span>
                    <span className="c-punc">,</span>
                    {'\n'}
                    {'  '}
                    <span className="c-prop">base</span>
                    <span className="c-punc">:</span> <span className="c-str">&apos;Chattogram, Bangladesh&apos;</span>
                    <span className="c-punc">,</span>
                    {'\n'}
                    {'  '}
                    <span className="c-prop">builds</span>
                    <span className="c-punc">:</span> <span className="c-punc">[</span>
                    <span className="c-str">&apos;websites&apos;</span>
                    <span className="c-punc">, </span>
                    <span className="c-str">&apos;online shops&apos;</span>
                    <span className="c-punc">,</span>
                    {'\n'}
                    {'           '}
                    <span className="c-str">&apos;admin panels&apos;</span>
                    <span className="c-punc">],</span>
                    {'\n'}
                    {'  '}
                    <span className="c-prop">stack</span>
                    <span className="c-punc">:</span> <span className="c-punc">[</span>
                    <span className="c-str">&apos;Next.js&apos;</span>
                    <span className="c-punc">, </span>
                    <span className="c-str">&apos;Laravel&apos;</span>
                    <span className="c-punc">, </span>
                    <span className="c-str">&apos;MySQL&apos;</span>
                    <span className="c-punc">],</span>
                    {'\n'}
                    {'  '}
                    <span className="c-prop">focus</span>
                    <span className="c-punc">:</span> <span className="c-str">&apos;fast, useful, reliable&apos;</span>
                    <span className="c-punc">,</span>
                    {'\n'}
                    {'  '}
                    <span className="c-prop">status</span>
                    <span className="c-punc">:</span> <span className="c-str">&apos;open to projects&apos;</span>
                    <span className="c-punc">,</span>
                    {'\n'}
                    <span className="c-punc">{'}'}</span>
                    <span className="c-punc">;</span>
                  </code>
                </pre>
                <div className="code-card__foot">
                  <span>
                    <span className="code-card__dot" /> build passing
                  </span>
                  <span>GMT +6</span>
                </div>
              </div>

              <div className="hero-chip hero-chip--one">
                <Code2 size={15} /> Next.js
              </div>
              <div className="hero-chip hero-chip--two">
                <Layers size={15} /> Laravel
              </div>
              <div className="hero-chip hero-chip--three">
                <Database size={15} /> MySQL
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Ticker ---------- */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1].map((copy) => (
              <div className="ticker__group" key={copy}>
                {tickerItems.map((item) => (
                  <span key={`${copy}-${item}`}>
                    {item} <i>✦</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Work ---------- */}
        <section id="work" className="section section--dark">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow eyebrow--lime">01 — Selected work</span>
                <h2 className="section-title">{settings.work_title}</h2>
              </div>
              <div className="section-head__side">
                <p>{settings.work_intro}</p>
                <a href="#contact" className="text-link text-link--light">
                  Start a project <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            {projects.length > 0 ? (
              <div className="work-grid">
                {projects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} wide={index === 0} />
                ))}
              </div>
            ) : (
              <div className="empty-block">
                <p>Projects will appear here soon. Add your first project from the admin panel.</p>
              </div>
            )}

            {projects.length > 0 ? (
              <div className="work-cta">
                <p>Have a product in mind?</p>
                <a href="#contact" className="btn btn--lime">
                  Let&apos;s build it together <ArrowUpRight size={18} />
                </a>
              </div>
            ) : null}
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section id="services" className="section section--light">
          <div className="container services-grid">
            <div className="services-intro">
              <span className="eyebrow eyebrow--dark">02 — Services</span>
              <h2 className="section-title">{settings.services_title}</h2>
              <p className="section-lead">{settings.services_intro}</p>

              <div className="mini-cta">
                <span className="mini-cta__label">Have something else in mind?</span>
                <a href="#contact" className="text-link">
                  Tell me about it <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <ol className="service-list">
              {services.map((service, index) => (
                <li key={service.id} className="service-row">
                  <span className="service-row__num">{String(index + 1).padStart(2, '0')}</span>
                  <div className="service-row__body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <span className="service-row__icon">
                    <ServiceIcon name={service.icon} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="section section--about">
          <div className="container about-grid">
            <div className="about-copy">
              <span className="eyebrow eyebrow--dark">03 — About me</span>
              <h2 className="section-title">{settings.about_title}</h2>
              <p className="about-lead">{settings.about_lead}</p>
              {settings.about_body.split(/\n\s*\n/).map((part, index) => (
                <p className="about-text" key={index}>
                  {part}
                </p>
              ))}

              {facts.length > 0 ? (
                <ul className="about-facts">
                  {facts.map((fact) => (
                    <li key={fact}>
                      <span>
                        <Check size={14} strokeWidth={2.6} />
                      </span>
                      {fact}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="toolbox">
              <div className="toolbox__head">
                <span className="toolbox__badge">
                  <Code2 size={16} /> Stack
                </span>
                <h3>{settings.skills_title}</h3>
                <p>{settings.skills_intro}</p>
              </div>

              <div className="toolbox__groups">
                {skillGroups.map((group) => (
                  <div className="tool-group" key={group.category}>
                    <h4>{group.category}</h4>
                    <ul>
                      {group.items.map((skill) => (
                        <li key={skill.id} className="skill-pill">
                          {skill.name}
                          <span className="skill-pill__bar" aria-hidden="true">
                            <i style={{ width: `${Math.min(100, Math.max(0, skill.level))}%` }} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="toolbox__foot">
                <span className="status-pill status-pill--dark">
                  <span className="status-pill__dot" aria-hidden="true" />
                  {settings.availability || 'Open to new projects'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="section section--contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="container contact-grid">
            <div className="contact-info">
              <span className="eyebrow eyebrow--lime">04 — Contact</span>
              <h2 className="section-title">{settings.contact_title}</h2>
              <p className="section-lead">{settings.contact_intro}</p>

              <ul className="contact-lines">
                {emails.map((email, index) => (
                  <li key={email}>
                    <span className="contact-lines__icon">
                      <Mail size={19} />
                    </span>
                    <span>
                      <small>{index === 0 ? 'Primary email' : 'Secondary email'}</small>
                      <a href={`mailto:${email}`}>{email}</a>
                    </span>
                  </li>
                ))}
                {phones.map((phone, index) => (
                  <li key={phone}>
                    <span className="contact-lines__icon">
                      <Phone size={19} />
                    </span>
                    <span>
                      <small>{index === 0 ? 'Phone' : 'Phone (alt)'}</small>
                      <a href={phoneHref(phone)}>{phone}</a>
                    </span>
                  </li>
                ))}
                <li>
                  <span className="contact-lines__icon">
                    <MapPin size={19} />
                  </span>
                  <span>
                    <small>Location</small>
                    <address>{settings.address}</address>
                  </span>
                </li>
              </ul>

              {settings.whatsapp ? (
                <a
                  className="btn btn--outline whatsapp-btn"
                  href={whatsappHref(settings.whatsapp, `Hello Shohel, I found your portfolio and want to talk about a project.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} /> Message on WhatsApp
                </a>
              ) : null}

              {settings.contact_note ? <p className="contact-note">{settings.contact_note}</p> : null}
            </div>

            <div className="contact-card">
              <div className="contact-card__head">
                <h3>Send a message</h3>
                <span>No forms lost. Messages land in my inbox.</span>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={settings} />
    </>
  );
}
