import { ThemedView } from '@/components/themed-view';
import { EmptyState } from '@/components/empty-state';

export default function HealthScreen() {
  return (
    <ThemedView style={{ flex: 1 }}>
      <EmptyState
        title="Health records"
        message="Vaccinations, medications, and weight history will live here."
      />
    </ThemedView>
  );
}
