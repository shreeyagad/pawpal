import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { Pet } from '@/types';

export type PetListItemProps = {
  pet: Pet;
  onPress: () => void;
};

const SPECIES_LABEL: Record<Pet['species'], string> = {
  dog: 'Dog',
  cat: 'Cat',
  bird: 'Bird',
  rabbit: 'Rabbit',
  reptile: 'Reptile',
  fish: 'Fish',
  other: 'Other',
};

export function PetListItem({ pet, onPress }: PetListItemProps) {
  const scheme = useColorScheme() ?? 'light';
  const palette = Colors[scheme];

  const subtitle = [SPECIES_LABEL[pet.species], pet.breed].filter(Boolean).join(' · ');

  return (
    <Pressable onPress={onPress} style={[styles.row, { borderBottomColor: palette.icon }]}>
      <View style={styles.text}>
        <ThemedText type="defaultSemiBold">{pet.name}</ThemedText>
        <ThemedText style={styles.subtitle}>{subtitle}</ThemedText>
      </View>
      <ThemedText style={[styles.chevron, { color: palette.icon }]}>›</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  subtitle: {
    opacity: 0.7,
    fontSize: 14,
  },
  chevron: {
    fontSize: 24,
  },
});
