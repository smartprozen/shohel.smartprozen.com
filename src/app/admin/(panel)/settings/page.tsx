import type { Metadata } from 'next';
import { Save } from 'lucide-react';
import { AdminFlash } from '@/components/admin/AdminFlash';
import { SubmitButton } from '@/components/admin/SubmitButton';
import { saveSettings } from '@/app/admin/actions';
import { getSettings } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Site content',
};

function Field({
  label,
  name,
  value,
  placeholder,
  hint,
  rows,
  full = false,
}: {
  label: string;
  name: string;
  value: string;
  placeholder?: string;
  hint?: string;
  rows?: number;
  full?: boolean;
}) {
  const id = `setting-${name}`;
  return (
    <div className={`admin-field ${full ? 'admin-field--full' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {rows ? (
        <textarea id={id} name={name} rows={rows} defaultValue={value} placeholder={placeholder} />
      ) : (
        <input id={id} name={name} type="text" defaultValue={value} placeholder={placeholder} />
      )}
      {hint ? <span className="form-hint">{hint}</span> : null}
    </div>
  );
}

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  const s = getSettings();

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <span className="admin-kicker">Content</span>
          <h1>Site content</h1>
          <p>Change the words and contact details on your website. Save once and the site updates right away.</p>
        </div>
      </div>

      <AdminFlash saved={saved === '1'} />

      <form action={saveSettings} className="admin-form" key={saved === '1' ? 'saved' : 'form'}>
        <section className="form-card">
          <div className="form-card__head">
            <h2>Brand and search</h2>
            <p>Your name, logo text and how the site appears in search results and browser tabs.</p>
          </div>
          <div className="form-card__body">
            <div className="form-grid">
              <Field label="Full name" name="site_name" value={s.site_name} />
              <Field label="Logo text" name="logo_text" value={s.logo_text} hint="The dot is added automatically." />
              <Field label="Role" name="role" value={s.role} placeholder="Full-stack web developer" />
              <Field label="Browser tab title" name="meta_title" value={s.meta_title} />
              <Field
                label="Search description"
                name="meta_description"
                value={s.meta_description}
                rows={3}
                full
                hint="Aim for one or two clear sentences."
              />
            </div>
          </div>
        </section>

        <section className="form-card">
          <div className="form-card__head">
            <h2>Hero section</h2>
            <p>The first thing visitors read when they open your website.</p>
          </div>
          <div className="form-card__body">
            <div className="form-grid">
              <Field
                label="Availability badge"
                name="availability"
                value={s.availability}
                placeholder="Available for new projects"
                hint="Leave empty to hide the green badge in the hero and toolbox."
              />
              <Field label="Small line under hero" name="hero_note" value={s.hero_note} />
              <Field label="Eyebrow line" name="hero_eyebrow" value={s.hero_eyebrow} full />
              <Field label="Headline" name="hero_title" value={s.hero_title} />
              <Field
                label="Green highlighted text"
                name="hero_highlight"
                value={s.hero_highlight}
                hint="Continues right after the headline."
              />
              <Field label="Intro paragraph" name="hero_description" value={s.hero_description} rows={3} full />
            </div>
          </div>
        </section>

        <section className="form-card">
          <div className="form-card__head">
            <h2>Section headings</h2>
            <p>Titles and short intros for Work, Services, About and Contact.</p>
          </div>
          <div className="form-card__body">
            <div className="form-grid">
              <Field label="Work heading" name="work_title" value={s.work_title} />
              <Field label="Work intro" name="work_intro" value={s.work_intro} />
              <Field label="Services heading" name="services_title" value={s.services_title} />
              <Field label="Services intro" name="services_intro" value={s.services_intro} />
              <Field label="Contact heading" name="contact_title" value={s.contact_title} />
              <Field label="Contact intro" name="contact_intro" value={s.contact_intro} />
            </div>
          </div>
        </section>

        <section className="form-card">
          <div className="form-card__head">
            <h2>About section</h2>
            <p>Tell visitors who you are and how you work.</p>
          </div>
          <div className="form-card__body">
            <div className="form-grid">
              <Field label="About heading" name="about_title" value={s.about_title} full />
              <Field label="Lead paragraph" name="about_lead" value={s.about_lead} rows={3} full />
              <Field
                label="About body"
                name="about_body"
                value={s.about_body}
                rows={7}
                full
                hint="Separate paragraphs with a blank line."
              />
              <Field
                label="Quick facts"
                name="about_facts"
                value={s.about_facts}
                rows={4}
                full
                hint="One fact per line. Each line gets a green check mark."
              />
              <Field
                label="Toolbox intro"
                name="skills_intro"
                value={s.skills_intro}
                full
                hint="The skills themselves are managed in the Skills page."
              />
            </div>
          </div>
        </section>

        <section className="form-card">
          <div className="form-card__head">
            <h2>Contact details</h2>
            <p>These appear in the Contact section and in the footer.</p>
          </div>
          <div className="form-card__body">
            <div className="form-grid">
              <Field label="Primary email" name="email_primary" value={s.email_primary} />
              <Field label="Secondary email" name="email_secondary" value={s.email_secondary} />
              <Field label="Primary phone" name="phone_primary" value={s.phone_primary} />
              <Field label="Secondary phone" name="phone_secondary" value={s.phone_secondary} />
              <Field
                label="WhatsApp number"
                name="whatsapp"
                value={s.whatsapp}
                hint="Leave empty to hide the WhatsApp button. Local numbers like 01… work."
              />
              <Field label="Address" name="address" value={s.address} />
              <Field label="Contact note" name="contact_note" value={s.contact_note} rows={3} full />
            </div>
          </div>
        </section>

        <section className="form-card">
          <div className="form-card__head">
            <h2>Social links</h2>
            <p>Optional links shown in the footer. Leave a field empty to hide that link.</p>
          </div>
          <div className="form-card__body">
            <div className="form-grid">
              <Field label="GitHub" name="social_github" value={s.social_github} placeholder="https://github.com/your-name" />
              <Field
                label="LinkedIn"
                name="social_linkedin"
                value={s.social_linkedin}
                placeholder="https://www.linkedin.com/in/your-name"
              />
              <Field label="Facebook" name="social_facebook" value={s.social_facebook} placeholder="https://facebook.com/your-page" />
              <Field label="YouTube" name="social_youtube" value={s.social_youtube} placeholder="https://youtube.com/@your-channel" />
            </div>
          </div>
        </section>

        <section className="form-card">
          <div className="form-card__head">
            <h2>Footer</h2>
            <p>The short line under your logo in the footer.</p>
          </div>
          <div className="form-card__body">
            <div className="form-grid">
              <Field label="Footer text" name="footer_text" value={s.footer_text} rows={3} full />
            </div>
          </div>
        </section>

        <div className="save-bar">
          <span>Changes appear on the website as soon as you save.</span>
          <SubmitButton>
            <Save size={16} /> Save changes
          </SubmitButton>
        </div>
      </form>
    </div>
  );
}
