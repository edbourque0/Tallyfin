import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api, ApiError } from '../lib/api';
import { channelList, dateShort, dateTime, daysLabel, money, plural, reminderKind } from '../lib/format';
import type { EnforcementOverview, EnforcementResult, RemindersOverview } from '../lib/types';
import { Banner, Card, ConfirmDialog, EmptyState, ErrorBanner, Issue, Modal, Spinner, StatusBadge, useToast } from '../components/ui';

interface RunResult {
  sent: number;
  dry_run?: boolean;
  title?: string;
  message?: string;
  warning?: string;
  channels?: Record<string, string>;
  skipped?: string;
}

export function RemindersPage() {
  const qc = useQueryClient();
  const { push: toast } = useToast();
  const [preview, setPreview] = useState<RunResult | null>(null);
  const query = useQuery({ queryKey: ['reminders'], queryFn: () => api.get<RemindersOverview>('/api/reminders/') });
  const enforcement = useQuery({ queryKey: ['enforcement'], queryFn: () => api.get<EnforcementOverview>('/api/enforcement/') });
  const [confirmApply, setConfirmApply] = useState(false);
  const syncNow = useMutation({
    mutationFn: () => api.post<{ started: boolean }>('/api/sync/'),
    onSuccess: (d) => {
      toast(d.started ? 'Sync started. This card updates when it finishes.' : 'A sync is already running.', 'info');
      window.setTimeout(() => {
        qc.invalidateQueries({ queryKey: ['enforcement'] });
        qc.invalidateQueries({ queryKey: ['sync-status'] });
      }, 8000);
    },
    onError: (err: Error) => toast(err.message, 'error'),
  });
  const applyEnforcement = useMutation({
    // Only the people shown in the confirmation are acted on, even if the list changed since.
    mutationFn: async (ids: number[]) => {
      const result = await api.post<EnforcementResult>('/api/enforcement/', { dry_run: false, subscriber_ids: ids });
      // Nothing applied at all (e.g. Jellyfin down): treat as a failure so the dialog stays open with Retry.
      if (result.skipped) throw new ApiError(200, result.skipped, result, 'not_configured');
      if (result.errors.length && !result.disabled.length && !result.enabled.length)
        throw new ApiError(200, failureSummary(result), result, result.failures?.[0]?.kind ?? 'error');
      return result;
    },
    onSuccess: (result) => {
      setConfirmApply(false);
      qc.invalidateQueries({ queryKey: ['enforcement'] });
      qc.invalidateQueries({ queryKey: ['subscribers'] });
      qc.invalidateQueries({ queryKey: ['dashboard'] });
      const parts: string[] = [];
      if (result.disabled.length) parts.push(`Turned off access for ${nameList(result.disabled.map((r) => r.name))}.`);
      if (result.enabled.length) parts.push(`Turned access back on for ${nameList(result.enabled.map((r) => r.name))}.`);
      if (result.errors.length) parts.push(failureSummary(result));
      toast(parts.join(' ') || 'Nothing changed.', result.errors.length ? 'error' : 'ok');
    },
  });

  const startAutomatic = useMutation({
    mutationFn: () => api.post<{ started: boolean }>('/api/enforcement/', { start_automatic: true }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['enforcement'] });
      toast('Automatic enforcement is on. It only turns access off after a reminder has gone out.', 'ok');
    },
    onError: (err: Error) => toast(err.message, 'error'),
  });

  const run = useMutation({
    mutationFn: (dry_run: boolean) => api.post<RunResult>('/api/reminders/', { dry_run }),
    onSuccess: (result, dry_run) => {
      if (dry_run) {
        setPreview(result);
        return;
      }
      qc.invalidateQueries({ queryKey: ['reminders'] });
      if (result.warning) toast(result.warning, 'error');
      else if (result.sent > 0) {
        const failed = Object.entries(result.channels ?? {}).filter(([, v]) => v !== 'ok');
        toast(
          failed.length
            ? `Reminder digest sent, with problems: ${failed.map(([, e]) => e).join('. ')}.`
            : `Reminder digest sent (${result.sent} subscribers).`,
          failed.length ? 'error' : 'ok',
        );
      } else toast('Nothing to send today', 'info');
    },
    onError: (err: Error) => toast(err.message, 'error'),
  });

  if (query.isLoading) return <Spinner label="Loading reminders…" />;
  if (query.error) return <ErrorBanner error={query.error} onRetry={() => query.refetch()} retrying={query.isFetching} />;
  const d = query.data!;
  const toDisable = enforcement.data?.pending_disable ?? [];
  const toEnable = enforcement.data?.pending_enable ?? [];
  const applyLabel =
    toDisable.length && toEnable.length
      ? `Apply ${toDisable.length + toEnable.length} changes`
      : toDisable.length
        ? `Turn off ${toDisable.length} account${toDisable.length === 1 ? '' : 's'}`
        : toEnable.length
          ? `Turn ${toEnable.length} account${toEnable.length === 1 ? '' : 's'} back on`
          : 'Nothing to apply';

  return (
    <div className="stack">
      {!d.enabled && <Banner kind="warn">Reminders are off, so nobody gets one and nobody's access turns off automatically. <Link to="/settings">Turn them on in Settings</Link>.</Banner>}
      {d.enabled && d.channels.length === 0 && (
        <Banner kind="warn">
          No notification channel is set up, so no reminders go out, and nobody's access turns off automatically. <Link to="/settings">Add a channel in Settings</Link>.
        </Banner>
      )}

      {confirmApply && enforcement.data && (
        <ConfirmDialog
          title={toDisable.length ? `${applyLabel}?` : `Turn access back on for ${nameList(toEnable.map((p) => p.name))}?`}
          confirmLabel={applyLabel}
          tone={toDisable.length ? 'danger' : 'default'}
          pending={applyEnforcement.isPending}
          error={applyEnforcement.error}
          onConfirm={() => applyEnforcement.mutate([...toDisable, ...toEnable].map((p) => p.subscriber_id))}
          onClose={() => {
            setConfirmApply(false);
            applyEnforcement.reset();
          }}
        >
          {enforcement.data.jellyfin_connection?.state === 'error' && !applyEnforcement.isError && (
            <Issue compact message={`Heads up: the last sync couldn't reach Jellyfin, so this will probably fail. ${enforcement.data.jellyfin_connection.message ?? ''}`} kind="timeout" />
          )}
          {toDisable.length > 0 && (
            <div className="stack" style={{ gap: 8 }}>
              <p>
                {toDisable.length === 1 ? 'This person loses' : 'These people lose'} access to Jellyfin now. Anything they're watching stops and every device is
                signed out.
              </p>
              <ul className="confirm-people">
                {toDisable.map((p) => (
                  <li key={p.subscriber_id}>
                    <span className="strong">{p.name}</span>
                    <span className="small text-muted">
                      {p.reason}
                      {p.reminded ? "" : " · hasn't had a reminder yet"}
                    </span>
                  </li>
                ))}
              </ul>
              {enforcement.data.disable_message && (
                <div className="quote">
                  <div className="small text-muted">They'll see this on screen</div>
                  <p>“{enforcement.data.disable_message}”</p>
                </div>
              )}
            </div>
          )}
          {toEnable.length > 0 && (
            <div className="stack" style={{ gap: 8 }}>
              <p>{toDisable.length ? 'Access comes back for:' : 'They can sign in to Jellyfin again right away.'}</p>
              {toDisable.length > 0 && (
                <ul className="confirm-people">
                  {toEnable.map((p) => (
                    <li key={p.subscriber_id}>
                      <span className="strong">{p.name}</span>
                      <span className="small text-muted">{p.reason}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {toDisable.length > 0 && (
            <p className="small text-muted">
              You can turn anyone back on from their page{enforcement.data.reenable_on_payment ? ', and recording a payment turns access back on automatically' : ''}.
            </p>
          )}
        </ConfirmDialog>
      )}

      <Card
        title="Access enforcement"
        subtitle={enforcement.data ? cutoffSentence(enforcement.data) : ''}
        actions={
          enforcement.data?.jellyfin_configured && toDisable.length + toEnable.length > 0 ? (
            <button className={`btn btn-sm ${toDisable.length ? 'btn-danger' : ''}`} onClick={() => setConfirmApply(true)} disabled={applyEnforcement.isPending}>
              {applyLabel}…
            </button>
          ) : undefined
        }
      >
        {enforcement.data && !enforcement.data.jellyfin_configured && (
          <div style={{ marginBottom: 16 }}>
            <Issue kind="not_configured" message="Tallyfin can't see or change anyone's Jellyfin access until Jellyfin is connected." />
          </div>
        )}
        {enforcement.data?.jellyfin_configured && enforcement.data.enabled && !enforcement.data.started && (
          <div className="hold" style={{ marginBottom: 16 }}>
            <p>
              <strong>Automatic enforcement is waiting for you.</strong> Check who it would affect below, then start it. Until you do, access only turns off when you
              apply it here.
            </p>
            <button className="btn btn-sm" onClick={() => startAutomatic.mutate()} disabled={startAutomatic.isPending}>
              Start automatic enforcement
            </button>
          </div>
        )}
        {enforcement.data?.jellyfin_connection?.state === 'error' && (
          <div style={{ marginBottom: 16 }}>
            <Issue
              message={
                toDisable.length || toEnable.length
                  ? `Automatic enforcement is stuck: the last sync couldn't reach Jellyfin, so nobody below has been changed yet. ${enforcement.data.jellyfin_connection.message ?? ''}`
                  : `The last sync couldn't reach Jellyfin, so automatic enforcement can't act until it can. ${enforcement.data.jellyfin_connection.message ?? ''}`
              }
              kind={enforcement.data.jellyfin_connection.kind}
              detail={enforcement.data.jellyfin_connection.detail}
              onRetry={() => syncNow.mutate()}
              retrying={syncNow.isPending}
              retryLabel="Sync now"
            />
          </div>
        )}
        {enforcement.isLoading ? (
          <Spinner />
        ) : enforcement.error ? (
          <ErrorBanner error={enforcement.error} />
        ) : (
          <div className="stack" style={{ gap: 20 }}>
            {/* Only the groups with someone in them; when nobody's access is about to change, one line says so. */}
            {toDisable.length === 0 && toEnable.length === 0 ? (
              <p className="small text-muted">
                {enforcement.data!.jellyfin_configured ? "Nobody's access is about to change." : 'Nobody would lose access right now.'}
              </p>
            ) : (
              <div className="grid grid-2">
                {[
                  { label: enforcement.data!.jellyfin_configured ? 'Due to be turned off' : 'Would be turned off once Jellyfin is connected', people: toDisable },
                  { label: 'Due to be turned back on', people: toEnable },
                ]
                  .filter((g) => g.people.length > 0)
                  .map((g) => (
                    <div key={g.label}>
                      <div className="group-label">{g.label}</div>
                      <div className="list">
                        {g.people.map((p) => (
                          <div className="list-item" key={p.subscriber_id}>
                            <div>
                              <div className="primary">
                                <Link to={`/subscribers/${p.subscriber_id}`}>{p.name}</Link>
                              </div>
                              <div className="secondary">
                                {p.reason}
                                {'reminded' in p && (p.reminded ? ' · reminded' : ' · not reminded yet, so only you can turn this off')}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            )}
            {enforcement.data!.events.length > 0 && (
              <div>
                <div className="group-label">Recent changes</div>
                <div className="list">
                  {enforcement.data!.events.slice(0, 8).map((e) => (
                    <div className="list-item" key={e.id}>
                      <div>
                        <div className="primary">
                          <Link to={`/subscribers/${e.subscriber}`}>{e.subscriber_name}</Link>{' '}
                          <span className="text-muted">{e.action === 'disabled' ? 'turned off' : 'turned back on'}</span>
                        </div>
                        <div className="secondary">{e.reason}</div>
                      </div>
                      <div className="small text-muted">{dateTime(e.created_at)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Card>

      <div className="grid grid-2">
        <Card title="Schedule" actions={<Link className="btn btn-sm" to="/settings">Change</Link>}>
          <dl className="kv">
            <dt>Daily digest at</dt>
            <dd>{d.reminder_time} (server time)</dd>
            <dt>Before due date</dt>
            <dd>{d.days_before.length ? d.days_before.map((n) => plural(n, 'day')).join(', ') : 'No advance reminders'}</dd>
            <dt>When overdue</dt>
            <dd>{d.overdue_every_days ? `The first day, then every ${plural(d.overdue_every_days, 'day')}` : 'The first day only'}</dd>
            <dt>Sent to</dt>
            <dd>
              {d.channels.length ? channelList(d.channels) : <span className="text-muted">Nowhere yet</span>}
            </dd>
            <dt>Last digest</dt>
            <dd>{d.last_run_date ? dateShort(d.last_run_date) : 'Not sent yet'}</dd>
          </dl>
        </Card>

        <Card
          title="Pending today"
          subtitle="What the next digest will contain"
          actions={
            d.pending.length > 0 ? (
              <div className="row">
                <button className="btn btn-sm" onClick={() => run.mutate(true)} disabled={run.isPending}>
                  Preview
                </button>
                {d.channels.length > 0 && (
                  <button className="btn btn-sm btn-primary" onClick={() => run.mutate(false)} disabled={run.isPending}>
                    Send now
                  </button>
                )}
              </div>
            ) : undefined
          }
        >
          {d.pending.length === 0 ? (
            <EmptyState title="Nothing to send today">Today's reminders have gone out, or nobody is due.</EmptyState>
          ) : (
            <div className="list">
              {d.pending.map((item) => (
                <div className="list-item" key={`${item.subscriber_id}-${item.kind}`}>
                  <div>
                    <div className="primary">
                      <Link to={`/subscribers/${item.subscriber_id}`}>{item.name}</Link>
                    </div>
                    <div className="secondary">
                      {item.plan} · {money(item.amount, item.currency ?? undefined)} · due {daysLabel(item.days_until_due)}
                    </div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Nothing sent yet: Schedule's "Last digest" already says so. */}
      {d.log.length > 0 && (
      <Card title="Sent log" subtitle="Last 50 reminders">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Sent</th>
                  <th>Subscriber</th>
                  <th>Kind</th>
                  <th>Due date</th>
                  <th>Channels</th>
                </tr>
              </thead>
              <tbody>
                {d.log.map((entry) => (
                  <tr key={entry.id}>
                    <td>{dateTime(entry.sent_at)}</td>
                    <td>
                      <Link to={`/subscribers/${entry.subscriber}`}>{entry.subscriber_name}</Link>
                    </td>
                    <td>{reminderKind(entry.kind)}</td>
                    <td>{dateShort(entry.due_date)}</td>
                    <td className="small text-muted">{channelList(entry.channels)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
      </Card>
      )}

      {preview && (
        <Modal title="Digest preview" onClose={() => setPreview(null)}>
          <div className="strong">{preview.title}</div>
          <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', margin: 0, color: 'var(--muted-foreground)' }}>{preview.message}</pre>
        </Modal>
      )}
    </div>
  );
}

/** The whole rule in one sentence, so nobody has to add up grace and extra days across Settings. */
function cutoffSentence(e: EnforcementOverview): string {
  if (!e.enabled) return 'Automatic enforcement is off. You can still turn access off by hand here.';
  const days = `${e.cutoff_days} day${e.cutoff_days === 1 ? '' : 's'}`;
  return `Access turns off ${days} after a missed payment, and only once a reminder about it has gone out.`;
}

/** "Camille", "Camille and Jonathan", "Camille, Jonathan and Olivier". */
function nameList(names: string[]): string {
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** Group failures by cause: "Couldn't turn off Jonathan or Olivier R. Can't reach Jellyfin at jf.local." */
function failureSummary(result: EnforcementResult): string {
  const failures = result.failures ?? [];
  if (!failures.length) return result.errors.join(' ');
  const byCause = new Map<string, typeof failures>();
  for (const f of failures) byCause.set(`${f.action}|${f.message}`, [...(byCause.get(`${f.action}|${f.message}`) ?? []), f]);
  return Array.from(byCause.values())
    .map((group) => {
      const names = group.map((f) => f.name);
      const who = names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} or ${names[names.length - 1]}`;
      const verb = group[0].action === 'disable' ? 'turn off' : 'turn back on';
      const sep = /[.!?]$/.test(who) ? ' ' : '. ';
      return `Couldn't ${verb} ${who}${sep}${group[0].message}`;
    })
    .join(' ');
}
