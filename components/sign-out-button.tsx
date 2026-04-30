import { Platform, Pressable, StyleSheet, Alert } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useSession } from '@/hooks/use-session';

export function SignOutButton() {
  const { signOut } = useSession();

  function confirmAndSignOut() {
    if (Platform.OS === 'web') {
      if (window.confirm('Sign out of PawPal?')) signOut();
      return;
    }
    Alert.alert('Sign out', 'Sign out of PawPal?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: () => signOut() },
    ]);
  }

  return (
    <Pressable onPress={confirmAndSignOut} style={styles.button} hitSlop={8}>
      <ThemedText type="link">Sign out</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
});
