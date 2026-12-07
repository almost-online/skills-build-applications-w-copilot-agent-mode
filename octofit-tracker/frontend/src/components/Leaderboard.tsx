import { CapabilityCard } from './CapabilityCard.js';
export default function Leaderboard() {
  return (
    <CapabilityCard
      title="Leaderboard"
      description="Compare team point totals."
      apiPath="/api/leaderboard"
      dataKey="leaderboard"
      emptyText="No leaderboard rankings or scores found."
      renderItem={(entry) => (
        <><strong>{String(entry.rank)}. {String(entry.teamName)}</strong> - {String(entry.totalPoints)} points</>
      )}
    />
  );
}
