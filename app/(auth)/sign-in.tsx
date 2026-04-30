import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AuthForm } from '@/components/auth-form';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { supabase } from '@/lib/supabase';

export default function SignIn() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">Welcome back</ThemedText>
        <ThemedText style={styles.subtitle}>Sign in to your PawPal account.</ThemedText>
      </View>
      <AuthForm
        submitLabel="Sign in"
        onSubmit={async (email, password) => {
          const { error } = await supabase.auth.signInWithPassword({ email, password });
          return { error: error?.message };
        }}
      />
      <Link href="/(auth)/sign-up" asChild>
        <Pressable style={styles.footer}>
          <ThemedText type="link">{`Don't have an account? Sign up`}</ThemedText>
        </Pressable>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    gap: 24,
  },
  header: {
    gap: 8,
  },
  subtitle: {
    opacity: 0.7,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 8,
  },
});
