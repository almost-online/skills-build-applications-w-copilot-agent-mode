import { CapabilityCard } from './CapabilityCard.js';

type Team = {
  name: string;
  mascot?: string;
  members?: unknown[];
};

export default function Teams() {
  return (
    <CapabilityCard<Team>
      title="Teams"
      description="Manage teams and members."
      path="/api/teams"
      responseKey="teams"
      emptyText="No teams"
      renderItem={(team) => (
        <span>{team.name}{team.mascot ? ` - ${team.mascot}` : ''}</span>
      )}
    />
  );
}
