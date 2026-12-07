import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

export default function Teams() {
  const [items, setItems] = useState<Record<string, unknown>[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getJson<{ teams: Record<string, unknown>[] }>('/api/teams')
      .then((payload) => {
        if (active) setItems(Array.isArray(payload.teams) ? payload.teams : []);
      })
      .catch((requestError: unknown) => {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Unable to load data');
      });
    return () => { active = false; };
  }, []);

  return (
    <CapabilityCard
      title="Teams"
      description="Manage teams and members."
      items={items}
      error={error}
      emptyText="No teams found."
      renderItem={(team) => {
        const members = Array.isArray(team.members)
          ? team.members.map((member) => {
              if (typeof member === 'string') return member;
              if (member && typeof member === 'object' && 'name' in member) return String(member.name);
              return '';
            }).filter(Boolean)
          : [];

        return (
          <>
            <strong>{String(team.name)}</strong>
            {team.mascot ? ` - ${String(team.mascot)}` : ''}
            {members.length > 0 ? ` - Members: ${members.join(', ')}` : ''}
          </>
        );
      }}
    />
  );
}
