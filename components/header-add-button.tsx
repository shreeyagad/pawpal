import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type HeaderAddButtonProps = {
  href: string;
};

export function HeaderAddButton({ href }: HeaderAddButtonProps) {
  const router = useRouter();
  const scheme = useColorScheme() ?? 'light';
  return (
    <Pressable
      onPress={() => router.push(href as never)}
      hitSlop={8}
      style={styles.button}>
      <ThemedText style={[styles.plus, { color: Colors[scheme].tint }]}>+</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  plus: {
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 28,
  },
});
