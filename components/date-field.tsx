import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type DateFieldProps = {
  value?: string;
  onChange: (value: string | undefined) => void;
  placeholder?: string;
};

function isoToDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function dateToIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function DateField({ value, onChange, placeholder = 'Select date' }: DateFieldProps) {
  const scheme = useColorScheme() ?? 'light';
  const palette = Colors[scheme];
  const [show, setShow] = useState(false);

  return (
    <View>
      <Pressable
        onPress={() => setShow(true)}
        style={[styles.field, { borderColor: palette.icon }]}>
        <ThemedText style={value ? undefined : { color: palette.icon }}>
          {value ?? placeholder}
        </ThemedText>
        {value ? (
          <Pressable
            onPress={() => onChange(undefined)}
            hitSlop={8}
            style={styles.clear}>
            <ThemedText style={{ color: palette.icon }}>×</ThemedText>
          </Pressable>
        ) : null}
      </Pressable>
      {show && (
        <DateTimePicker
          value={value ? isoToDate(value) : new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          maximumDate={new Date()}
          onChange={(event, selectedDate) => {
            if (Platform.OS !== 'ios') setShow(false);
            if (event.type === 'set' && selectedDate) {
              onChange(dateToIso(selectedDate));
              if (Platform.OS === 'ios') setShow(false);
            } else if (event.type === 'dismissed') {
              setShow(false);
            }
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
  },
  clear: {
    paddingHorizontal: 4,
  },
});
