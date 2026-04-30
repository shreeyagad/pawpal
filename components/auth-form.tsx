import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type AuthFormProps = {
  submitLabel: string;
  onSubmit: (email: string, password: string) => Promise<{ error?: string | null }>;
};

function notify(title: string, message: string) {
  if (Platform.OS === 'web') window.alert(`${title}\n\n${message}`);
  else Alert.alert(title, message);
}

export function AuthForm({ submitLabel, onSubmit }: AuthFormProps) {
  const scheme = useColorScheme() ?? 'light';
  const palette = Colors[scheme];

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!email || !password) {
      notify('Missing fields', 'Enter both email and password.');
      return;
    }
    setLoading(true);
    const { error } = await onSubmit(email.trim(), password);
    setLoading(false);
    if (error) notify('Authentication failed', error);
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        autoComplete="email"
        value={email}
        onChangeText={setEmail}
        placeholderTextColor={palette.icon}
        style={[styles.input, { color: palette.text, borderColor: palette.icon }]}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="password"
        value={password}
        onChangeText={setPassword}
        placeholderTextColor={palette.icon}
        style={[styles.input, { color: palette.text, borderColor: palette.icon }]}
      />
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
    width: '100%',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  buttonText: {
    fontWeight: '600',
    fontSize: 16,
  },
});
