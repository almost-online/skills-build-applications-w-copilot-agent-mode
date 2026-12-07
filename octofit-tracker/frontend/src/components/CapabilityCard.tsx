import { useEffect, useState, type ReactNode } from 'react';
import { getJson } from '../api/client.js';

type Props<T> = {
  title: string;
  description: string;
  path: string;
  responseKey: string;
  emptyText: string;
  renderItem: (item: T) => ReactNode;
};

export function CapabilityCard<T>({
  title,
  description,
  path,
  responseKey,
  emptyText,
  renderItem,
}: Props<T>) {
  const [items, setItems] = useState<T[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setItems(null);
    setError('');

    getJson<Record<string, T[]>>(path)
      .then((data) => {
        if (active) setItems(Array.isArray(data[responseKey]) ? data[responseKey] : []);
      })
      .catch((requestError: unknown) => {
        if (active) {
          const detail = requestError instanceof Error ? requestError.message : 'Unknown error';
          setError(`Unable to load ${title.toLowerCase()}: ${detail}`);
        }
      });

    return () => {
      active = false;
    };
  }, [path, responseKey, title]);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">{title}</h2>
        <p>{description}</p>
        {error ? (
          <p role="alert" className="text-danger">{error}</p>
        ) : items === null ? (
          <p role="status">Loading {title.toLowerCase()}...</p>
        ) : items.length === 0 ? (
          <p>{emptyText}</p>
        ) : (
          <ul className="list-unstyled mb-0">
            {items.map((item, index) => (
              <li className="mb-2" key={index}>{renderItem(item)}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
