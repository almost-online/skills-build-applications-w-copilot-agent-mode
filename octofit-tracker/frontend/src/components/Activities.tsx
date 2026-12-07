import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Activity = {
  type: string;
  minutes: number;
  points: number;
};

export default function Activities() {
  const [activities, setActivities] = useState<Activity[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getJson<{ activities: Activity[] }>('/api/activities')
      .then((data) => {
        if (active) setActivities(Array.isArray(data.activities) ? data.activities : []);
      })
      .catch((requestError: unknown) => {
        if (active) {
          const detail = requestError instanceof Error ? requestError.message : 'Unknown error';
          setError(`Unable to load activities: ${detail}`);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">Activities</h2>
        <p>Track student activity minutes and points.</p>
        {error ? (
          <p role="alert" className="text-danger">{error}</p>
        ) : activities === null ? (
          <p role="status">Loading activities...</p>
        ) : activities.length === 0 ? (
          <p>No activities</p>
        ) : (
          <ul className="list-unstyled mb-0">
            {activities.map((activity, index) => (
              <li className="mb-2" key={index}>
                {activity.type} - {activity.minutes} minutes ({activity.points} points)
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
