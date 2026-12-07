import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

export default function Leaderboard() {
  const [items, setItems] = useState<Record<string, unknown>[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getJson<{ leaderboard: Record<string, unknown>[] }>('/api/leaderboard')
      .then((payload) => {
        if (active) setItems(Array.isArray(payload.leaderboard) ? payload.leaderboard : []);
      })
      .catch((requestError: unknown) => {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Unable to load data');
      });
    return () => { active = false; };
  }, []);

  return (
    <CapabilityCard
      title="Leaderboard"
      description="Compare team point totals."
      items={items}
      error={error}
      emptyText="No leaderboard rankings or scores found."
      renderItem={(entry) => (
        <><strong>{String(entry.rank)}. {String(entry.teamName)}</strong> - {String(entry.totalPoints)} points</>
      )}
    />
  );
}
