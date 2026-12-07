import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Team = {
  name: string;
  mascot?: string;
  members?: unknown[];
};

export default function Teams() {
  const [teams, setTeams] = useState<Team[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getJson<{ teams: Team[] }>('/api/teams')
      .then((data) => {
        if (active) setTeams(Array.isArray(data.teams) ? data.teams : []);
      })
      .catch((requestError: unknown) => {
        if (active) {
          const detail = requestError instanceof Error ? requestError.message : 'Unknown error';
          setError(`Unable to load teams: ${detail}`);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">Teams</h2>
        <p>Manage teams and members.</p>
        {error ? (
          <p role="alert" className="text-danger">{error}</p>
        ) : teams === null ? (
          <p role="status">Loading teams...</p>
        ) : teams.length === 0 ? (
          <p>No teams</p>
        ) : (
          <ul className="list-unstyled mb-0">
            {teams.map((team, index) => (
              <li className="mb-2" key={index}>
                {team.name}{team.mascot ? ` - ${team.mascot}` : ''}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
