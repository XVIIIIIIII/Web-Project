import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

// عرض السعر بوحدة العملة التي يرسلها الخادم
export function rent(amount: string, currency: string) {
  return (
    Number(amount).toLocaleString('en-US', { maximumFractionDigits: 2 }) +
    ' ' +
    currency
  );
}

// توفير زر واضح للمس والقراءة بقارئ الشاشة
export function Action({
  label,
  onPress,
  selected,
}: {
  label: string;
  onPress: () => void;
  selected?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[s.action, selected && s.active]}
    >
      <Text style={[s.actionText, selected && s.white]}>{label}</Text>
    </Pressable>
  );
}

// توضيح التوفر بالنص واللون
export function Availability({ status }: { status: string }) {
  const available = status === 'available';
  return (
    <View style={[s.badge, !available && s.occupied]}>
      <Text style={s.badgeText}>{available ? 'Available' : 'Occupied'}</Text>
    </View>
  );
}

// توحيد الألوان والمسافات وأحجام عناصر الشاشتين
export const s = StyleSheet.create({
  stack: { gap: 10 },
  page: { flex: 1, backgroundColor: '#F7F6F1' },
  content: { padding: 20, gap: 14, paddingBottom: 32 },
  title: { fontSize: 34, lineHeight: 41, fontWeight: '700', color: '#193F42' },
  section: { fontSize: 17, fontWeight: '700', color: '#234749' },
  text: { fontSize: 16, lineHeight: 24, color: '#365456' },
  meta: { fontSize: 14, color: '#495F60' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
  action: {
    minHeight: 46,
    minWidth: 48,
    paddingHorizontal: 13,
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#8FA5A0',
    backgroundColor: '#FFFFFF',
  },
  actionText: { fontWeight: '600', fontSize: 15, color: '#234749' },
  active: { backgroundColor: '#235A55', borderColor: '#235A55' },
  white: { color: '#FFFFFF' },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#CFDAD5',
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: { width: '100%', aspectRatio: 1.75, backgroundColor: '#E0EAE4' },
  cardBody: { padding: 16, gap: 8 },
  cardTitle: { fontSize: 22, fontWeight: '700', color: '#193F42' },
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: '#D5EBDD',
    borderRadius: 8,
  },
  occupied: { backgroundColor: '#E8DDCF' },
  badgeText: { fontSize: 14, fontWeight: '600', color: '#263F3C' },
});
