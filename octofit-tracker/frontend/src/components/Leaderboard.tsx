import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type LeaderboardEntry = {
  teamName: string;
  totalPoints: number;
  rank: number;
};

export default function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getJson<{ leaderboard: LeaderboardEntry[] }>('/api/leaderboard')
      .then((data) => {
        if (active) setEntries(Array.isArray(data.leaderboard) ? data.leaderboard : []);
      })
      .catch((requestError: unknown) => {
        if (active) {
          const detail = requestError instanceof Error ? requestError.message : 'Unknown error';
          setError(`Unable to load leaderboard: ${detail}`);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">Leaderboard</h2>
        <p>Compare team point totals.</p>
        {error ? (
          <p role="alert" className="text-danger">{error}</p>
        ) : entries === null ? (
          <p role="status">Loading leaderboard...</p>
        ) : entries.length === 0 ? (
          <p>No leaderboard rankings</p>
        ) : (
          <ul className="list-unstyled mb-0">
            {entries.map((entry, index) => (
              <li className="mb-2" key={index}>
                #{entry.rank} {entry.teamName} - {entry.totalPoints} points
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
