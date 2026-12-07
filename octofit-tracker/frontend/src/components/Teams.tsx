import { CapabilityCard } from './CapabilityCard.js';
export default function Teams() {
  return (
    <CapabilityCard
      title="Teams"
      description="Manage teams and members."
      apiPath="/api/teams"
      dataKey="teams"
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
