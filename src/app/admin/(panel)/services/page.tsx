import type { Metadata } from 'next';
import { Save } from 'lucide-react';
import { AdminFlash } from '@/components/admin/AdminFlash';
import { DeleteForm } from '@/components/admin/DeleteForm';
import { SubmitButton } from '@/components/admin/SubmitButton';
import { deleteService, saveService } from '@/app/admin/actions';
import { getAllServices } from '@/lib/queries';
import { SERVICE_ICONS } from '@/lib/seed-content';
import type { Service } from '@/lib/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Services',
};

function ServiceEditor({
  service,
  nextSort,
  index,
}: {
  service?: Service;
  nextSort: number;
  index?: number;
}) {
  const key = service?.id ?? 'new';
  return (
    <article className={`editor-card ${service ? '' : 'editor-card--new'}`}>
      <div className="editor-card__top">
        {service ? (
          <span className="editor-card__num">Service {String((index ?? 0) + 1).padStart(2, '0')}</span>
        ) : (
          <div>
            <h2>Add a new service</h2>
            <p>New services appear at the end of the list on your website, or wherever the sort order puts them.</p>
          </div>
        )}
        {service ? (
          <DeleteForm
            action={deleteService.bind(null, service.id)}
            confirmText={`Delete the "${service.title}" service? This cannot be undone.`}
          />
        ) : null}
      </div>

      <form action={saveService} className="editor-form">
        <input type="hidden" name="id" value={service?.id ?? 0} />
        <div className="editor-grid editor-grid--service">
          <div className="admin-field">
            <label htmlFor={`service-title-${key}`}>Service title</label>
            <input
              id={`service-title-${key}`}
              name="title"
              type="text"
              defaultValue={service?.title || ''}
              placeholder="e.g. Website redesign"
              required
            />
          </div>
          <div className="admin-field">
            <label htmlFor={`service-icon-${key}`}>Icon</label>
            <select id={`service-icon-${key}`} name="icon" defaultValue={service?.icon || 'code'}>
              {SERVICE_ICONS.map((icon) => (
                <option key={icon.value} value={icon.value}>
                  {icon.label}
                </option>
              ))}
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor={`service-sort-${key}`}>Order</label>
            <input
              id={`service-sort-${key}`}
              name="sortOrder"
              type="number"
              min={-9999}
              max={9999}
              defaultValue={service?.sortOrder ?? nextSort}
            />
          </div>
          <div className="admin-field admin-field--full">
            <label htmlFor={`service-desc-${key}`}>Short description</label>
            <textarea
              id={`service-desc-${key}`}
              name="description"
              rows={2}
              defaultValue={service?.description || ''}
              placeholder="What do you offer, and what does the client get?"
            />
          </div>
        </div>

        <div className="editor-foot">
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={service?.published ?? true} />
            <span>Visible on the website</span>
          </label>
          <SubmitButton className="abtn abtn--ghost abtn--sm" pendingText="Saving…">
            <Save size={15} /> {service ? 'Save service' : 'Add service'}
          </SubmitButton>
        </div>
      </form>
    </article>
  );
}

export default async function AdminServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const { saved, deleted } = await searchParams;
  const services = getAllServices();
  const nextSort = services.reduce((max, service) => Math.max(max, service.sortOrder), 0) + 1;

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <span className="admin-kicker">Content</span>
          <h1>Services</h1>
          <p>These are the services listed in the “What I do” section of your website.</p>
        </div>
      </div>

      <AdminFlash saved={saved === '1'} deleted={deleted === '1'} />

      <ServiceEditor nextSort={nextSort} />

      <div className="editor-list">
        {services.map((service, index) => (
          <ServiceEditor key={service.id} service={service} nextSort={nextSort} index={index} />
        ))}
      </div>

      {services.length === 0 ? (
        <div className="panel">
          <div className="empty-state">
            <h3>No services yet</h3>
            <p>Add your first service above. It will show on your website right away.</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
