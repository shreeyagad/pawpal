import { ThemedView } from '@/components/themed-view';
import { EmptyState } from '@/components/empty-state';

export default function SuppliesScreen() {
  return (
    <ThemedView style={{ flex: 1 }}>
      <EmptyState
        title="Supplies"
        message="Track food, treats, and other supplies before you run out."
      />
    </ThemedView>
  );
}
