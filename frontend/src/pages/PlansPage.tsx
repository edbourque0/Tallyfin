import { FormEvent, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { money, plural } from '../lib/format';
import type { AppSettings, DurationUnit, Plan } from '../lib/types';
import { PageActions } from '../components/Layout';
import { TRASH_ICON } from '../components/PaymentList';
import { Card, ConfirmDialog, EmptyState, ErrorBanner, Field, Modal, Spinner, useElementWidth, useToast } from '../components/ui';

interface PlanForm {
  name: string;
  description: string;
  price: string;
  currency: string;
  duration_value: string;
  duration_unit: DurationUnit;
  is_active: boolean;
  sort_order: string;
}

function toForm(plan: Plan | null, currency: string): PlanForm {
  return {
    name: plan?.name ?? '',
    description: plan?.description ?? '',
    price: plan ? String(plan.price) : '',
    currency: plan?.currency ?? currency,
    duration_value: String(plan?.duration_value ?? 1),
    duration_unit: plan?.duration_unit ?? 'month',
    is_active: plan?.is_active ?? true,
    sort_order: String(plan?.sort_order ?? 0),
  };
}

const ICONS = {
  edit: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  ),
  archive: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect width="20" height="5" x="2" y="3" rx="1" />
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
      <path d="M10 12h4" />
    </svg>
  ),
  restore: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  ),
};

export function PlansPage() {
  const qc = useQueryClient();
  const { push: toast } = useToast();
  const plans = useQuery({ queryKey: ['plans'], queryFn: () => api.get<Plan[]>('/api/plans/') });
  const settings = useQuery({ queryKey: ['settings'], queryFn: () => api.get<AppSettings>('/api/settings/') });
  const [modal, setModal] = useState<{ plan: Plan | null } | null>(null);

  const [confirmDelete, setConfirmDelete] = useState<Plan | null>(null);
  const [wrapRef, width] = useElementWidth<HTMLDivElement>();
  const narrow = width > 0 && width < 680;
  const remove = useMutation({
    mutationFn: (plan: Plan) => api.del(`/api/plans/${plan.id}/`),
    onSuccess: (_data, plan) => {
      setConfirmDelete(null);
      qc.invalidateQueries({ queryKey: ['plans'] });
      qc.invalidateQueries({ queryKey: ['subscribers'] });
      toast(`Deleted ${plan.name}.`, 'ok');
    },
    onError: (err: Error) => {
      setConfirmDelete(null);
      toast(err.message, 'error');
    },
  });
  // Archiving is the safe "remove": people already on the plan keep it, it just can't be picked for anyone new.
  const setActive = useMutation({
    mutationFn: ({ plan, active }: { plan: Plan; active: boolean }) => api.patch<Plan>(`/api/plans/${plan.id}/`, { is_active: active }),
    onSuccess: (_data, { plan, active }) => {
      qc.invalidateQueries({ queryKey: ['plans'] });
      qc.invalidateQueries({ queryKey: ['subscribers'] });
      if (active) toast(`${plan.name} is available again.`, 'ok');
      else
        toast(
          plan.subscriber_count
            ? `Archived ${plan.name}. ${plan.subscriber_count} subscriber${plan.subscriber_count === 1 ? ' keeps' : 's keep'} it; it can't be picked for anyone new.`
            : `Archived ${plan.name}.`,
          'ok',
          { duration: 8000, action: { label: 'Undo', onClick: () => setActive.mutate({ plan, active: true }) } },
        );
    },
    onError: (err: Error) => toast(err.message, 'error'),
  });

  if (plans.isLoading) return <Spinner label="Loading plans…" />;
  if (plans.error) return <ErrorBanner error={plans.error} onRetry={() => plans.refetch()} retrying={plans.isFetching} />;
  const list = plans.data ?? [];

  return (
    <div className="stack" ref={wrapRef}>
      <PageActions>
        <button className="btn btn-primary" onClick={() => setModal({ plan: null })}>
          New plan
        </button>
      </PageActions>
      {list.length === 0 ? (
        <Card>
          <EmptyState title="No plans yet">
            A plan is a price for a period of access, like “Monthly, 10 USD / month”. Assign one to each subscriber; recording a payment extends their due date by one
            period.
          </EmptyState>
        </Card>
      ) : (
        <ul className={`plan-list ${narrow ? 'is-narrow' : ''}`}>
          {list.map((p) => (
            <li className="plan-row" key={p.id}>
              <div className="plan-name">
                <div className="row" style={{ gap: 8 }}>
                  <span className="strong">{p.name}</span>
                  {!p.is_active && <span className="badge badge-neutral">Archived</span>}
                </div>
                {p.description && <div className="small text-muted">{p.description}</div>}
              </div>
              <div className="plan-price">
                <div className="strong mono">
                  {money(p.price, p.currency)} <span className="text-muted" style={{ fontWeight: 400 }}>every {p.duration_label}</span>
                </div>
                {p.duration_label !== 'month' && <div className="small text-muted">≈&nbsp;{money(p.monthly_price, p.currency)} a month</div>}
              </div>
              <div className="plan-count small text-muted">{plural(p.subscriber_count, 'subscriber')}</div>
              <div className="actions plan-actions">
                <button className="icon-btn" onClick={() => setModal({ plan: p })} aria-label={`Edit ${p.name}`} title="Edit">
                  {ICONS.edit}
                </button>
                {p.is_active ? (
                  <button className="icon-btn" onClick={() => setActive.mutate({ plan: p, active: false })} disabled={setActive.isPending} aria-label={`Archive ${p.name}`} title="Archive">
                    {ICONS.archive}
                  </button>
                ) : (
                  <button className="icon-btn" onClick={() => setActive.mutate({ plan: p, active: true })} disabled={setActive.isPending} aria-label={`Restore ${p.name}`} title="Restore">
                    {ICONS.restore}
                  </button>
                )}
                {!p.is_active && p.subscriber_count === 0 && (
                  <button className="icon-btn icon-btn-danger" onClick={() => setConfirmDelete(p)} aria-label={`Delete ${p.name}`} title="Delete">
                    {TRASH_ICON}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
      {confirmDelete && (
        <ConfirmDialog
          title={`Delete ${confirmDelete.name}?`}
          confirmLabel="Delete plan"
          pending={remove.isPending}
          onConfirm={() => remove.mutate(confirmDelete)}
          onClose={() => setConfirmDelete(null)}
        >
          <p>Nobody is on this plan, so no one's billing changes. This can't be undone.</p>
          {confirmDelete.payment_count > 0 && (
            <p className="small text-muted">
              {confirmDelete.payment_count} past payment{confirmDelete.payment_count === 1 ? '' : 's'} stay in the ledger, but will no longer show which plan they
              were for. Keeping it archived preserves that.
            </p>
          )}
        </ConfirmDialog>
      )}
      {modal && <PlanModal plan={modal.plan} currency={settings.data?.currency ?? 'USD'} onClose={() => setModal(null)} />}
    </div>
  );
}

function PlanModal({ plan, currency, onClose }: { plan: Plan | null; currency: string; onClose: () => void }) {
  const qc = useQueryClient();
  const { push: toast } = useToast();
  const [form, setForm] = useState<PlanForm>(() => toForm(plan, currency));
  const set = <K extends keyof PlanForm>(key: K, value: PlanForm[K]) => setForm((f) => ({ ...f, [key]: value }));

  const save = useMutation({
    mutationFn: () => {
      const body = {
        ...form,
        price: Number(form.price),
        duration_value: Number(form.duration_value),
        sort_order: Number(form.sort_order || 0),
      };
      return plan ? api.patch<Plan>(`/api/plans/${plan.id}/`, body) : api.post<Plan>('/api/plans/', body);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['plans'] });
      qc.invalidateQueries({ queryKey: ['subscribers'] });
      toast(plan ? 'Plan updated' : 'Plan created', 'ok');
      onClose();
    },
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    save.mutate();
  };
  const days = { day: 1, week: 7, month: 30.4375, year: 365.25 }[form.duration_unit] * (Number(form.duration_value) || 1);
  const monthly = form.price ? (Number(form.price) / days) * 30.4375 : 0;

  return (
    <Modal title={plan ? `Edit ${plan.name}` : 'New plan'} onClose={onClose}>
      <form className="stack" onSubmit={submit}>
        <ErrorBanner error={save.error} />
        <Field label="Name">
          <input value={form.name} onChange={(e) => set('name', e.target.value)} required autoFocus placeholder="Monthly" />
        </Field>
        <div className="field-row">
          <Field label="Price">
            <input type="number" min="0" step="0.01" value={form.price} onChange={(e) => set('price', e.target.value)} required />
          </Field>
          <Field label="Currency">
            <input value={form.currency} onChange={(e) => set('currency', e.target.value.toUpperCase())} maxLength={8} required />
          </Field>
        </div>
        <div className="field-row">
          <Field label="Period length">
            <input type="number" min="1" value={form.duration_value} onChange={(e) => set('duration_value', e.target.value)} required />
          </Field>
          <Field label="Unit">
            <select value={form.duration_unit} onChange={(e) => set('duration_unit', e.target.value as DurationUnit)}>
              <option value="day">day(s)</option>
              <option value="week">week(s)</option>
              <option value="month">month(s)</option>
              <option value="year">year(s)</option>
            </select>
          </Field>
        </div>
        <div className="help">≈ {money(monthly, form.currency || currency)} per month</div>
        <Field label="Description">
          <textarea value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="What is included (streams, 4K, requests…)" />
        </Field>
        <Field label="Sort order" help="Lower numbers list first.">
          <input type="number" value={form.sort_order} onChange={(e) => set('sort_order', e.target.value)} />
        </Field>
        <div className="form-actions">
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" disabled={save.isPending}>
            {save.isPending ? 'Saving…' : plan ? 'Save changes' : 'Create plan'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
