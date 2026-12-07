import { CapabilityCard } from './CapabilityCard.js';
export default function Teams() {
  return (
    <CapabilityCard
      title="Teams"
      description="Manage teams and members."
      apiPath="/api/teams"
      dataKey="teams"
      emptyText="No teams found."
      renderItem={(team) => (
        <><strong>{String(team.name)}</strong>{team.mascot ? ` - ${String(team.mascot)}` : ''}</>
      )}
    />
  );
}
