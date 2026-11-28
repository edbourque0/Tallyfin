import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { dateShort, money, plural } from '../lib/format';
import type { AppSettings, Payment } from '../lib/types';
import { Card, EmptyState, ErrorBanner, Spinner, useElementWidth } from '../components/ui';
import { PaymentList, TRASH_ICON } from '../components/PaymentList';
import { CurrencyNotice } from '../components/CurrencyNotice';
import { useDeletePayment, usePendingPaymentDeletes } from '../lib/undo';

export function PaymentsPage() {
  const [search, setSearch] = useState('');
  const payments = useQuery({ queryKey: ['payments'], queryFn: () => api.get<Payment[]>('/api/payments/') });
  const settings = useQuery({ queryKey: ['settings'], queryFn: () => api.get<AppSettings>('/api/settings/') });
  const currency = settings.data?.currency ?? 'USD';

  const deletePayment = useDeletePayment();
  const [wrapRef, width] = useElementWidth<HTMLDivElement>();
  const asList = width > 0 && width < 760;
  const pendingDeletes = usePendingPaymentDeletes();

  const list = useMemo(() => (payments.data ?? []).filter((p) => !pendingDeletes.has(p.id)), [payments.data, pendingDeletes]);
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return q ? list.filter((p) => p.subscriber_name.toLowerCase().includes(q) || (p.note ?? '').toLowerCase().includes(q)) : list;
  }, [list, search]);

  const stats = useMemo(() => {
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const year = String(now.getFullYear());
    let total = 0;
    let month = 0;
    let thisYear = 0;
    for (const p of list) {
      const amount = Number(p.amount);
      total += amount;
      if (p.paid_at.startsWith(ym)) month += amount;
      if (p.paid_at.startsWith(year)) thisYear += amount;
    }
    return { total, month, thisYear };
  }, [list]);

  const anyPeriod = filtered.some((p) => p.period_start);

  if (payments.isLoading) return <Spinner label="Loading payments…" />;
  if (payments.error) return <ErrorBanner error={payments.error} onRetry={() => payments.refetch()} retrying={payments.isFetching} />;

  return (
    <div className="stack" ref={wrapRef}>
      <CurrencyNotice />
      <div className="row-between">
        <p className="ledger-sum">
          <span><strong>{money(stats.month, currency)}</strong> this month</span>
          <span><strong>{money(stats.thisYear, currency)}</strong> this year</span>
          <span>
            <strong>{money(stats.total, currency)}</strong> all time, {plural(list.length, 'payment')}
          </span>
        </p>
        <input
          className="search"
          type="search"
          aria-label="Search payments by subscriber or note"
          placeholder="Search by name or note…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {filtered.length === 0 ? (
        <Card>
          {search ? (
            <EmptyState title="No payments match">Try another name, or clear the search.</EmptyState>
          ) : (
            <EmptyState title="No payments yet">They show up here as you record them.</EmptyState>
          )}
        </Card>
      ) : asList ? (
        <Card>
          <PaymentList payments={filtered} onDelete={deletePayment} showName />
        </Card>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Paid</th>
                <th>Subscriber</th>
                <th>Plan</th>
                <th className="num">Amount</th>
                {anyPeriod && <th>Period covered</th>}
                <th>Method</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>{dateShort(p.paid_at)}</td>
                  <td>
                    <Link to={`/subscribers/${p.subscriber}`}>{p.subscriber_name}</Link>
                    {p.note && <div className="pay-note">{p.note}</div>}
                  </td>
                  <td>{p.plan_name ?? <span className="text-muted">—</span>}</td>
                  <td className="num strong">{money(p.amount, p.currency)}</td>
                  {anyPeriod && <td className="small">{p.period_start ? `${dateShort(p.period_start)} → ${dateShort(p.period_end)}` : '—'}</td>}
                  <td>{p.method || <span className="text-muted">—</span>}</td>
                  <td>
                    <div className="actions">
                      <button className="icon-btn" onClick={() => deletePayment(p)} aria-label={`Delete ${money(p.amount, p.currency)} payment from ${p.subscriber_name}`} title="Delete payment">
                        {TRASH_ICON}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
