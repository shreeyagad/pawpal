import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { AuthForm } from '@/components/auth-form';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { supabase } from '@/lib/supabase';

export default function SignUp() {
  const router = useRouter();
  const scheme = useColorScheme() ?? 'light';
  const palette = Colors[scheme];

  const [pendingEmail, setPendingEmail] = useState<string | null>(null);

  function dismissConfirmation() {
    setPendingEmail(null);
    router.replace('/(auth)/sign-in');
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">Create your account</ThemedText>
        <ThemedText style={styles.subtitle}>Start tracking your pets in seconds.</ThemedText>
      </View>
      <AuthForm
        submitLabel="Sign up"
        onSubmit={async (email, password) => {
          const { data, error } = await supabase.auth.signUp({ email, password });
          if (error) return { error: error.message };
          if (!data.session) setPendingEmail(email);
          return {};
        }}
      />
      <Link href="/(auth)/sign-in" asChild>
        <Pressable style={styles.footer}>
          <ThemedText type="link">Already have an account? Sign in</ThemedText>
        </Pressable>
      </Link>

      <Modal
        visible={pendingEmail !== null}
        animationType="fade"
        transparent
        onRequestClose={dismissConfirmation}>
        <Pressable style={styles.modalBackdrop} onPress={dismissConfirmation}>
          <Pressable
            style={[styles.modalCard, { backgroundColor: palette.background }]}
            onPress={(e) => e.stopPropagation()}>
            <ThemedText type="subtitle">Check your email</ThemedText>
            <ThemedText style={styles.modalBody}>
              {`We sent a confirmation link to ${pendingEmail}. Click it to verify your account, then sign in.`}
            </ThemedText>
            <Pressable
              onPress={dismissConfirmation}
              style={[styles.modalButton, { backgroundColor: palette.tint }]}>
              <ThemedText
                style={[styles.modalButtonText, { color: scheme === 'dark' ? '#000' : '#fff' }]}>
                Got it
              </ThemedText>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    borderRadius: 12,
    padding: 24,
    gap: 16,
    width: '100%',
    maxWidth: 400,
  },
  modalBody: {
    opacity: 0.8,
  },
  modalButton: {
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  modalButtonText: {
    fontWeight: '600',
    fontSize: 16,
  },
});
