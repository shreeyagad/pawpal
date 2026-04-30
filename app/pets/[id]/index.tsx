import { Link, Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { deletePet, getPet } from '@/lib/pets';
import type { Pet } from '@/types';

const SPECIES_LABEL: Record<Pet['species'], string> = {
  dog: 'Dog',
  cat: 'Cat',
  bird: 'Bird',
  rabbit: 'Rabbit',
  reptile: 'Reptile',
  fish: 'Fish',
  other: 'Other',
};

function confirmDelete(message: string): Promise<boolean> {
  if (Platform.OS === 'web') {
    return Promise.resolve(window.confirm(message));
  }
  return new Promise((resolve) => {
    Alert.alert('Delete pet', message, [
      { text: 'Cancel', style: 'cancel', onPress: () => resolve(false) },
      { text: 'Delete', style: 'destructive', onPress: () => resolve(true) },
    ]);
  });
}

export default function PetDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const scheme = useColorScheme() ?? 'light';
  const palette = Colors[scheme];

  const [pet, setPet] = useState<Pet | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      (async () => {
        try {
          const p = await getPet(id);
          if (!cancelled) setPet(p);
        } catch (e) {
          if (!cancelled) setError(e instanceof Error ? e.message : String(e));
        }
      })();
      return () => {
        cancelled = true;
      };
    }, [id]),
  );

  async function handleDelete() {
    if (!pet) return;
    const ok = await confirmDelete(`Delete ${pet.name}? This also removes their records, appointments, and supplies.`);
    if (!ok) return;
    try {
      await deletePet(pet.id);
      router.back();
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (Platform.OS === 'web') window.alert(`Delete failed\n\n${msg}`);
      else Alert.alert('Delete failed', msg);
    }
  }

  if (error) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText style={styles.error}>{error}</ThemedText>
      </ThemedView>
    );
  }
  if (pet === undefined) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator />
      </ThemedView>
    );
  }
  if (pet === null) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText>Pet not found.</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={{ flex: 1 }}>
      <Stack.Screen
        options={{
          title: pet.name,
          headerRight: () => (
            <Link href={`/pets/${pet.id}/edit`} asChild>
              <Pressable hitSlop={8} style={styles.headerButton}>
                <ThemedText type="link">Edit</ThemedText>
              </Pressable>
            </Link>
          ),
        }}
      />
      <View style={styles.content}>
        <Field label="Name" value={pet.name} />
        <Field label="Species" value={SPECIES_LABEL[pet.species]} />
        {pet.breed ? <Field label="Breed" value={pet.breed} /> : null}
        {pet.birthDate ? <Field label="Birth date" value={pet.birthDate} /> : null}
      </View>

      <Pressable
        onPress={handleDelete}
        style={[styles.deleteButton, { borderColor: palette.icon }]}>
        <ThemedText style={styles.deleteText}>Delete pet</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.field}>
      <ThemedText style={styles.fieldLabel}>{label}</ThemedText>
      <ThemedText>{value}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 24,
    gap: 16,
    flex: 1,
  },
  field: {
    gap: 4,
  },
  fieldLabel: {
    fontWeight: '600',
    opacity: 0.7,
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  error: {
    color: '#b42318',
    textAlign: 'center',
  },
  headerButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  deleteButton: {
    margin: 24,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  deleteText: {
    color: '#b42318',
    fontWeight: '600',
  },
});
