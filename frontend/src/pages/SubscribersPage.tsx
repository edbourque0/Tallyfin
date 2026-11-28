import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { dateShort, daysLabel, hours, money, relative } from '../lib/format';
import type { AppSettings, Plan, Subscriber } from '../lib/types';
import { Avatar, Card, EmptyState, ErrorBanner, Spinner, StatusBadge, useDetailsPopover, useElementWidth, useSort, SortHeader } from '../components/ui';
import { PaymentModal, SubscriptionModal } from '../components/SubscriberModals';

/** Below this content width the table becomes a list of people; below COMPACT_BELOW it drops the usage columns. */
const LIST_BELOW = 720;
const COMPACT_BELOW = 1040;
const TIGHT_BELOW = 840;

const SORTS: { value: string; label: string; key: keyof Row; dir: 'asc' | 'desc' }[] = [
  { value: 'due', label: 'Next payment', key: 'due', dir: 'asc' },
  { value: 'name', label: 'Name', key: 'name', dir: 'asc' },
  { value: 'status', label: 'Status', key: 'status', dir: 'asc' },
  { value: 'revenue', label: 'Monthly revenue', key: 'revenue', dir: 'desc' },
];

const EDIT_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

type Filter = 'all' | 'paying' | 'due_soon' | 'overdue' | 'unassigned' | 'exempt';
const FILTER_KEYS: Filter[] = ['all', 'paying', 'due_soon', 'overdue', 'unassigned', 'exempt'];

interface Row {
  sub: Subscriber;
  name: string;
  plan: string;
  status: string;
  /** null for anyone not billed, so they sort after everyone with a date. */
  due: string | null;
  daysUntil: number | null;
  lastWatched: string;
  hours30: number;
  plays30: number;
  requests30: number;
  revenue: number;
}

export function SubscribersPage() {
  // Filters live in the URL: they survive going to a subscriber and back, reloads, and can be bookmarked.
  const [params, setParams] = useSearchParams();
  const filter = (FILTER_KEYS.includes(params.get('show') as Filter) ? params.get('show') : 'all') as Filter;
  const search = params.get('q') ?? '';
  const planFilter = params.get('plan') ?? '';
  const showRemoved = params.get('removed') === '1';
  const setParam = (key: string, value: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  const setFilter = (f: Filter) => setParam('show', f === 'all' ? '' : f);
  const setSearch = (q: string) => setParam('q', q);
  const setPlanFilter = (p: string) => setParam('plan', p);
  const setShowRemoved = (v: boolean) => setParam('removed', v ? '1' : '');
  const activeFilters = (planFilter ? 1 : 0) + (showRemoved ? 1 : 0);
  const clearFilters = () =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        ['show', 'q', 'plan', 'removed'].forEach((k) => next.delete(k));
        return next;
      },
      { replace: true },
    );
  const [editing, setEditing] = useState<Subscriber | null>(null);
  const [paying, setPaying] = useState<Subscriber | null>(null);
  const [wrapRef, width] = useElementWidth<HTMLDivElement>();
  const filtersRef = useDetailsPopover<HTMLDetailsElement>();
  const asList = width > 0 && width < LIST_BELOW;
  const tight = width > 0 && width < TIGHT_BELOW;

  const subs = useQuery({
    queryKey: ['subscribers', showRemoved],
    queryFn: () => api.get<Subscriber[]>(`/api/subscribers/${showRemoved ? '?include_removed=1' : ''}`),
  });
  // Usage columns only earn their space when there is usage to show.
  const anyWatch = (subs.data ?? []).some((x) => x.usage?.tracearr_user_id);
  const anyRequests = (subs.data ?? []).some((x) => x.usage?.seerr_user_id != null);
  const compact = (width > 0 && width < COMPACT_BELOW) || (!anyWatch && !anyRequests);
  const plans = useQuery({ queryKey: ['plans'], queryFn: () => api.get<Plan[]>('/api/plans/') });
  const settings = useQuery({ queryKey: ['settings'], queryFn: () => api.get<AppSettings>('/api/settings/') });
  const currency = settings.data?.currency ?? 'USD';

  const rows = useMemo<Row[]>(
    () =>
      (subs.data ?? []).map((s) => ({
        sub: s,
        name: s.name,
        plan: s.plan?.name ?? '',
        status: s.status,
        due: s.is_paying && s.next_payment_date ? s.next_payment_date : null,
        daysUntil: s.days_until_due,
        lastWatched: s.usage?.last_watched_at ?? '',
        hours30: s.usage?.hours_30d ?? 0,
        plays30: s.usage?.plays_30d ?? 0,
        requests30: s.usage?.seerr_requests_30d ?? 0,
        revenue: s.monthly_revenue,
      })),
    [subs.data],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (q && !r.name.toLowerCase().includes(q)) return false;
      if (planFilter && String(r.sub.plan?.id ?? '') !== planFilter) return false;
      switch (filter) {
        case 'paying':
          return r.sub.is_paying;
        case 'overdue':
          return r.status === 'overdue' || r.status === 'expired';
        case 'due_soon':
        case 'unassigned':
        case 'exempt':
          return r.status === filter;
        default:
          return true;
      }
    });
  }, [rows, search, planFilter, filter]);

  // Default order: who owes first (earliest due date at the top), since that's what this page is opened for.
  const { sorted, toggle: toggleSort, setSort, key: sortKey, dir: sortDir } = useSort<Row>(filtered, (params.get('sort') as keyof Row) || 'due', params.get('dir') === 'desc' ? 'desc' : 'asc');
  useEffect(() => {
    const wantSort = sortKey === 'due' && sortDir === 'asc' ? null : String(sortKey);
    const wantDir = wantSort ? sortDir : null;
    if (params.get('sort') === wantSort && params.get('dir') === wantDir) return; // already in the URL: no navigation
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (wantSort && wantDir) {
          next.set('sort', wantSort);
          next.set('dir', wantDir);
        } else {
          next.delete('sort');
          next.delete('dir');
        }
        return next;
      },
      { replace: true },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only react to sort changes
  }, [sortKey, sortDir]);
  const toggle = toggleSort;
  const subSort = { key: sortKey, dir: sortDir, toggle };

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: rows.length, paying: 0, due_soon: 0, overdue: 0, unassigned: 0, exempt: 0 };
    for (const r of rows) {
      if (r.sub.is_paying) c.paying++;
      if (r.status === 'due_soon') c.due_soon++;
      if (r.status === 'overdue' || r.status === 'expired') c.overdue++;
      if (r.status === 'unassigned') c.unassigned++;
      if (r.status === 'exempt') c.exempt++;
    }
    return c;
  }, [rows]);

  if (subs.isLoading || plans.isLoading)
    return (
      <div ref={wrapRef}>
        <Spinner label="Loading subscribers…" />
      </div>
    );
  if (subs.error)
    return (
      <div ref={wrapRef}>
        <ErrorBanner error={subs.error} onRetry={() => subs.refetch()} retrying={subs.isFetching} />
      </div>
    );

  const FILTERS: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'paying', label: 'Paying' },
    { key: 'due_soon', label: 'Due soon' },
    { key: 'overdue', label: 'Overdue' },
    { key: 'unassigned', label: 'No plan' },
    { key: 'exempt', label: 'Exempt' },
  ];

  return (
    <div className="stack" ref={wrapRef}>
      <div className="toolbar">
        <div className="scroll-strip">
          <div className="pill-tabs" role="group" aria-label="Filter subscribers">
            {FILTERS.map((f) => (
              <button key={f.key} className={filter === f.key ? 'active' : ''} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
                {f.label} <span className="text-muted">{counts[f.key]}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="toolbar-controls">
          <input
            className="search"
            type="search"
            placeholder="Search users…"
            aria-label="Search users"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <details className="filters" ref={filtersRef}>
            <summary className="btn">
              Filters{activeFilters > 0 ? <span className="filters-count">{activeFilters}</span> : null}
            </summary>
            <div className="filters-panel">
              <label className="field">
                <span>Plan</span>
                <select value={planFilter} onChange={(e) => setPlanFilter(e.target.value)}>
                  <option value="">All plans</option>
                  {(plans.data ?? []).map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="check">
                <input type="checkbox" checked={showRemoved} onChange={(e) => setShowRemoved(e.target.checked)} /> Include people removed from Jellyfin
              </label>
            </div>
          </details>
          {asList && (
            <select
              value={SORTS.find((o) => o.key === sortKey)?.value ?? 'due'}
              onChange={(e) => {
                const o = SORTS.find((x) => x.value === e.target.value)!;
                setSort(o.key, o.dir);
              }}
              aria-label="Sort by"
            >
              {SORTS.map((o) => (
                <option key={o.value} value={o.value}>
                  Sort: {o.label}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {rows.length === 0 ? (
        <Card>
          <EmptyState title="No subscribers yet">
            Connect Jellyfin in <Link to="/settings">Settings</Link> and run a sync to import your users.
          </EmptyState>
        </Card>
      ) : asList ? (
        <ul className="people" aria-label="Subscribers">
          {sorted.length === 0 && (
            <li className="people-empty">
              <EmptyState title="No one matches">
                <button type="button" className="btn btn-sm" onClick={clearFilters} style={{ marginTop: 8 }}>
                  Clear filters and search
                </button>
              </EmptyState>
            </li>
          )}
          {sorted.map((r) => {
            const s = r.sub;
            const dueTone = s.status === 'overdue' || s.status === 'expired' ? 'text-critical' : s.status === 'due_soon' ? 'text-warning' : 'text-muted';
            return (
              <li className="person" key={s.id}>
                <Link className="person-main" to={`/subscribers/${s.id}`}>
                  <Avatar name={s.name} url={s.avatar_url} />
                  <div className="person-text">
                    <div className="person-name">{s.name}</div>
                    <div className="person-meta">
                      <StatusBadge status={s.status} label={s.status_label} />
                      {s.next_payment_date && s.is_paying ? (
                        <>
                          <span className={`small ${dueTone}`}>
                            {dateShort(s.next_payment_date)} · {daysLabel(s.days_until_due)}
                          </span>
                          <span className="small text-muted">{money(r.revenue, s.plan?.currency ?? currency)}/month</span>
                        </>
                      ) : s.plan ? (
                        <span className="small text-muted">{s.plan.name}</span>
                      ) : null}
                    </div>
                  </div>
                </Link>
                <div className="person-actions">
                  {s.is_paying && (
                    <button className="btn btn-sm" onClick={() => setPaying(s)} aria-label={`Record a payment from ${s.name}`}>
                      Payment
                    </button>
                  )}
                  <button className="icon-btn" onClick={() => setEditing(s)} aria-label={`Edit ${s.name}`} title="Edit">
                    {EDIT_ICON}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className={`table-wrap subs-table ${compact ? 'compact' : ''} ${tight ? 'tight' : ''}`}>
          <table>
            <thead>
              <tr>
                <SortHeader<Row> label="User" column="name" sort={subSort} />
                <SortHeader<Row> label="Plan" column="plan" sort={subSort} />
                <SortHeader<Row> label="Status" column="status" sort={subSort} />
                <SortHeader<Row> label="Next payment" column="due" sort={subSort} />
                <SortHeader<Row> label="Last watched" column="lastWatched" sort={subSort} defaultDir="desc" className="col-usage" />
                <SortHeader<Row> label="30d watched" column="hours30" sort={subSort} defaultDir="desc" className="num col-usage" />
                <SortHeader<Row> label="Plays" column="plays30" sort={subSort} defaultDir="desc" className="num col-usage" />
                <SortHeader<Row> label="Requests" column="requests30" sort={subSort} defaultDir="desc" className="num col-usage" />
                <SortHeader<Row> label="Per month" column="revenue" sort={subSort} defaultDir="desc" className="num col-revenue" />
                <th />
              </tr>
            </thead>
            <tbody>
              {sorted.length === 0 && (
                <tr>
                  <td colSpan={10}>
                    <EmptyState title="No one matches">
                      <button type="button" className="btn btn-sm" onClick={clearFilters} style={{ marginTop: 8 }}>
                        Clear filters and search
                      </button>
                    </EmptyState>
                  </td>
                </tr>
              )}
              {sorted.map((r) => {
                const s = r.sub;
                return (
                  <tr key={s.id}>
                    <td>
                      <div className="cell-user">
                        <Avatar name={s.name} url={s.avatar_url} />
                        <div>
                          <div className="name">
                            <Link to={`/subscribers/${s.id}`}>{s.name}</Link>
                          </div>
                          <div className="sub">
                            {s.is_admin && <span className="tag">admin</span>} {s.is_disabled && <span className="tag">{s.access_disabled_by_app ? 'access off (Tallyfin)' : 'access off'}</span>}{' '}
                            {s.removed_from_jellyfin && <span className="tag">removed</span>} {s.contact || s.email || ''}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>{s.plan ? <span>{s.plan.name}</span> : <span className="text-muted">—</span>}</td>
                    <td>
                      <StatusBadge status={s.status} label={s.status_label} />
                    </td>
                    <td>
                      {s.next_payment_date && s.is_paying ? (
                        <div>
                          <div className="nowrap">{dateShort(s.next_payment_date)}</div>
                          <div className={`small ${s.status === 'overdue' ? 'text-critical' : s.status === 'due_soon' ? 'text-warning' : 'text-muted'}`}>{daysLabel(s.days_until_due)}</div>
                        </div>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    <td className={`col-usage ${r.lastWatched ? '' : 'muted'}`}>{r.lastWatched ? relative(r.lastWatched) : s.usage?.tracearr_user_id ? 'never' : '—'}</td>
                    <td className="num col-usage">{s.usage?.tracearr_user_id ? hours(r.hours30) : <span className="text-muted">—</span>}</td>
                    <td className="num col-usage">{s.usage?.tracearr_user_id ? r.plays30 : <span className="text-muted">—</span>}</td>
                    <td className="num col-usage">{s.usage?.seerr_user_id != null ? r.requests30 : <span className="text-muted">—</span>}</td>
                    <td className="num col-revenue">{s.is_paying ? money(r.revenue, s.plan?.currency ?? currency) : <span className="text-muted">—</span>}</td>
                    <td>
                      {/* Payment only where there is a plan to pay for; editing is one quiet icon. */}
                      <div className="actions">
                        {s.is_paying && (
                          <button className="btn btn-sm" onClick={() => setPaying(s)} aria-label={`Record a payment from ${s.name}`}>
                            Payment
                          </button>
                        )}
                        <button className="icon-btn" onClick={() => setEditing(s)} aria-label={`Edit ${s.name}'s subscription`} title="Edit">
                          {EDIT_ICON}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {editing && <SubscriptionModal subscriber={editing} plans={plans.data ?? []} onClose={() => setEditing(null)} />}
      {paying && <PaymentModal subscriber={paying} currency={currency} onClose={() => setPaying(null)} />}
    </div>
  );
}
