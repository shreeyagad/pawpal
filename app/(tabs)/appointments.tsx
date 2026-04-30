import { ThemedView } from '@/components/themed-view';
import { EmptyState } from '@/components/empty-state';

export default function AppointmentsScreen() {
  return (
    <ThemedView style={{ flex: 1 }}>
      <EmptyState
        title="No appointments"
        message="Schedule vet visits, grooming, and reminders."
      />
    </ThemedView>
  );
}
