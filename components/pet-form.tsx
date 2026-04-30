import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { DateField } from '@/components/date-field';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { PetInput } from '@/lib/pets';
import type { Species } from '@/types';

const SPECIES_OPTIONS: { value: Species; label: string }[] = [
  { value: 'dog', label: 'Dog' },
  { value: 'cat', label: 'Cat' },
  { value: 'bird', label: 'Bird' },
  { value: 'rabbit', label: 'Rabbit' },
  { value: 'reptile', label: 'Reptile' },
  { value: 'fish', label: 'Fish' },
  { value: 'other', label: 'Other' },
];

function notify(title: string, message: string) {
  if (Platform.OS === 'web') window.alert(`${title}\n\n${message}`);
  else Alert.alert(title, message);
}

export type PetFormProps = {
  initial?: PetInput;
  submitLabel: string;
  onSubmit: (input: PetInput) => Promise<{ error?: string | null }>;
};

export function PetForm({ initial, submitLabel, onSubmit }: PetFormProps) {
  const scheme = useColorScheme() ?? 'light';
  const palette = Colors[scheme];

  const [name, setName] = useState(initial?.name ?? '');
  const [species, setSpecies] = useState<Species>(initial?.species ?? 'dog');
  const [breed, setBreed] = useState(initial?.breed ?? '');
  const [birthDate, setBirthDate] = useState<string | undefined>(initial?.birthDate);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    const trimmedName = name.trim();
    if (!trimmedName) {
      notify('Missing name', 'Please give your pet a name.');
      return;
    }

    setLoading(true);
    const { error } = await onSubmit({
      name: trimmedName,
      species,
      breed: breed.trim() || undefined,
      birthDate,
    });
    setLoading(false);
    if (error) notify('Could not save', error);
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.field}>
        <ThemedText style={styles.label}>Name</ThemedText>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Bella"
          placeholderTextColor={palette.icon}
          style={[styles.input, { color: palette.text, borderColor: palette.icon }]}
        />
      </View>

      <View style={styles.field}>
        <ThemedText style={styles.label}>Species</ThemedText>
        <View style={styles.pillRow}>
          {SPECIES_OPTIONS.map((opt) => {
            const selected = opt.value === species;
            return (
              <Pressable
                key={opt.value}
                onPress={() => setSpecies(opt.value)}
                style={[
                  styles.pill,
                  {
                    borderColor: selected ? palette.tint : palette.icon,
                    backgroundColor: selected ? palette.tint : 'transparent',
                  },
                ]}>
                <ThemedText
                  style={[
                    styles.pillText,
                    { color: selected ? (scheme === 'dark' ? '#000' : '#fff') : palette.text },
                  ]}>
                  {opt.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.field}>
        <ThemedText style={styles.label}>Breed (optional)</ThemedText>
        <TextInput
          value={breed}
          onChangeText={setBreed}
          placeholder="Golden Retriever"
          placeholderTextColor={palette.icon}
          style={[styles.input, { color: palette.text, borderColor: palette.icon }]}
        />
      </View>

      <View style={styles.field}>
        <ThemedText style={styles.label}>Birth date (optional)</ThemedText>
        <DateField value={birthDate} onChange={setBirthDate} placeholder="Select birth date" />
      </View>

      <Pressable
        onPress={handleSubmit}
        disabled={loading}
        style={[styles.button, { backgroundColor: palette.tint, opacity: loading ? 0.6 : 1 }]}>
        {loading ? (
          <ActivityIndicator color={scheme === 'dark' ? '#000' : '#fff'} />
        ) : (
          <ThemedText style={[styles.buttonText, { color: scheme === 'dark' ? '#000' : '#fff' }]}>
            {submitLabel}
          </ThemedText>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 20,
  },
  field: {
    gap: 8,
  },
  label: {
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 14,
    fontWeight: '500',
  },
  button: {
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    marginTop: 8,
  },
  buttonText: {
    fontWeight: '600',
    fontSize: 16,
  },
});
