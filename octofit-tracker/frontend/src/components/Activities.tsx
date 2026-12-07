import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

export default function Activities() {
  const [items, setItems] = useState<Record<string, unknown>[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getJson<{ activities: Record<string, unknown>[] }>('/api/activities')
      .then((payload) => {
        if (active) setItems(Array.isArray(payload.activities) ? payload.activities : []);
      })
      .catch((requestError: unknown) => {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Unable to load data');
      });
    return () => { active = false; };
  }, []);

  return (
    <CapabilityCard
      title="Activities"
      description="Track student activity minutes and points."
      items={items}
      error={error}
      emptyText="No activities found."
      renderItem={(activity) => (
        <><strong>{String(activity.type)}</strong> - {String(activity.minutes)} minutes, {String(activity.points)} points</>
      )}
    />
  );
}
