import { CapabilityCard } from './CapabilityCard.js';

type WorkoutSuggestion = {
  title: string;
  reason: string;
  minutes?: number;
};

const userEmail = 'mona@example.com';

export default function Workouts() {
  return (
    <CapabilityCard<WorkoutSuggestion>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      path={`/api/workouts/suggestions/${encodeURIComponent(userEmail)}`}
      responseKey="suggestions"
      emptyText="No workout suggestions"
      renderItem={(suggestion) => (
        <span>{suggestion.title}{suggestion.reason ? ` - ${suggestion.reason}` : ''}</span>
      )}
    />
  );
}
