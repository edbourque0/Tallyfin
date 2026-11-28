import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import type { AppSettings, Plan } from '../lib/types';
import { Banner } from './ui';

/**
 * Totals add amounts as they are, without converting between currencies. When any plan is priced in a
 * currency other than the default, say so where totals appear instead of letting them pass as exact.
 */
export function CurrencyNotice() {
  const plans = useQuery({ queryKey: ['plans'], queryFn: () => api.get<Plan[]>('/api/plans/') });
  const settings = useQuery({ queryKey: ['settings'], queryFn: () => api.get<AppSettings>('/api/settings/') });
  const base = settings.data?.currency;
  if (!base || !plans.data) return null;
  const others = Array.from(new Set(plans.data.map((p) => p.currency).filter((c) => c && c !== base)));
  if (others.length === 0) return null;
  const list = others.length === 1 ? others[0] : `${others.slice(0, -1).join(', ')} and ${others[others.length - 1]}`;
  return (
    <Banner kind="warn">
      Some plans are priced in {list}, but totals here add every amount as if it were {base}, without converting.{' '}
      {others.length === 1 ? (
        <>
          If you only charge in {list}, <Link to="/settings">make {list} the default currency</Link>.
        </>
      ) : (
        <Link to="/settings">Check the default currency</Link>
      )}
    </Banner>
  );
}
