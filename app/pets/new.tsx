import { Stack, useRouter } from 'expo-router';

import { PetForm } from '@/components/pet-form';
import { ThemedView } from '@/components/themed-view';
import { createPet } from '@/lib/pets';
import { useSession } from '@/hooks/use-session';

export default function NewPet() {
  const router = useRouter();
  const { session } = useSession();

  return (
    <ThemedView style={{ flex: 1 }}>
      <Stack.Screen options={{ title: 'Add pet' }} />
      <PetForm
        submitLabel="Add pet"
        onSubmit={async (input) => {
          if (!session) return { error: 'Not signed in.' };
          try {
            await createPet(input, session.user.id);
            router.back();
            return {};
          } catch (e) {
            return { error: e instanceof Error ? e.message : String(e) };
          }
        }}
      />
    </ThemedView>
  );
}
