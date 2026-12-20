import type { Metadata } from 'next';
import { Save } from 'lucide-react';
import { AdminFlash } from '@/components/admin/AdminFlash';
import { DeleteForm } from '@/components/admin/DeleteForm';
import { SubmitButton } from '@/components/admin/SubmitButton';
import { deleteSkill, saveSkill } from '@/app/admin/actions';
import { getSkills } from '@/lib/queries';
import type { Skill } from '@/lib/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Skills',
};

function SkillEditor({
  skill,
  nextSort,
  categories,
}: {
  skill?: Skill;
  nextSort: number;
  categories: string[];
}) {
  const key = skill?.id ?? 'new';
  return (
    <article className={`editor-card ${skill ? '' : 'editor-card--new'}`}>
      <div className="editor-card__top">
        {skill ? (
          <span className="editor-card__num">{skill.category}</span>
        ) : (
          <div>
            <h2>Add a new skill</h2>
            <p>Group similar skills by using the same category name. The bar shows your comfort level.</p>
          </div>
        )}
        {skill ? (
          <DeleteForm
            action={deleteSkill.bind(null, skill.id)}
            confirmText={`Remove "${skill.name}" from your toolbox?`}
          />
        ) : null}
      </div>

      <form action={saveSkill} className="editor-form">
        <input type="hidden" name="id" value={skill?.id ?? 0} />
        <div className="editor-grid editor-grid--skill">
          <div className="admin-field">
            <label htmlFor={`skill-name-${key}`}>Skill name</label>
            <input
              id={`skill-name-${key}`}
              name="name"
              type="text"
              defaultValue={skill?.name || ''}
              placeholder="e.g. TypeScript"
              required
            />
          </div>
          <div className="admin-field">
            <label htmlFor={`skill-cat-${key}`}>Category</label>
            <input
              id={`skill-cat-${key}`}
              name="category"
              type="text"
              list="skill-categories"
              defaultValue={skill?.category || ''}
              placeholder="e.g. Frontend"
            />
          </div>
          <div className="admin-field">
            <label htmlFor={`skill-level-${key}`}>Level (0–100)</label>
            <input
              id={`skill-level-${key}`}
              name="level"
              type="number"
              min={0}
              max={100}
              defaultValue={skill?.level ?? 80}
            />
          </div>
          <div className="admin-field">
            <label htmlFor={`skill-sort-${key}`}>Order</label>
            <input
              id={`skill-sort-${key}`}
              name="sortOrder"
              type="number"
              min={-9999}
              max={9999}
              defaultValue={skill?.sortOrder ?? nextSort}
            />
          </div>
        </div>

        <div className="editor-foot">
          <span className="editor-foot__hint">
            {skill ? `Shown in the “${skill.category}” group.` : 'Pick an existing category or type a new one.'}
          </span>
          <SubmitButton className="abtn abtn--ghost abtn--sm" pendingText="Saving…">
            <Save size={15} /> {skill ? 'Save skill' : 'Add skill'}
          </SubmitButton>
        </div>
      </form>
      {!skill ? (
        <datalist id="skill-categories">
          {categories.map((category) => (
            <option key={category} value={category} />
          ))}
        </datalist>
      ) : null}
    </article>
  );
}

export default async function AdminSkillsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const { saved, deleted } = await searchParams;
  const skills = getSkills();
  const nextSort = skills.reduce((max, skill) => Math.max(max, skill.sortOrder), 0) + 1;
  const categories = Array.from(new Set(skills.map((skill) => skill.category)));

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <span className="admin-kicker">Content</span>
          <h1>Skills</h1>
          <p>These tools fill the toolbox card in your About section. Drag-free ordering: use the order number.</p>
        </div>
      </div>

      <AdminFlash saved={saved === '1'} deleted={deleted === '1'} />

      <SkillEditor nextSort={nextSort} categories={categories} />

      <div className="editor-list">
        {skills.map((skill) => (
          <SkillEditor key={skill.id} skill={skill} nextSort={nextSort} categories={categories} />
        ))}
      </div>
    </div>
  );
}
