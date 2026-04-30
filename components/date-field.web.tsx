import { Fonts } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';

export type DateFieldProps = {
  value?: string;
  onChange: (value: string | undefined) => void;
  placeholder?: string;
};

export function DateField({ value, onChange }: DateFieldProps) {
  const color = useThemeColor({}, 'text');
  const borderColor = useThemeColor({}, 'icon');
  const today = new Date().toISOString().slice(0, 10);

  return (
    <input
      type="date"
      value={value ?? ''}
      max={today}
      onChange={(e) => onChange(e.target.value || undefined)}
      style={{
        border: `1px solid ${borderColor}`,
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        color: value ? color : borderColor,
        backgroundColor: 'transparent',
        fontFamily: Fonts.sans,
        minHeight: 48,
        boxSizing: 'border-box',
      }}
    />
  );
}
