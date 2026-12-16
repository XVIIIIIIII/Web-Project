import React from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import {
  CardData,
  listPath,
  PropertyType,
  Status,
  usePropertyRequest,
} from './properties';
import { PropertyCard } from './PropertyCard';
import { Action, s } from './ui';

// ربط النصوص المعروضة بقيم الفلترة المعتمدة في الخادم
const types = [
  ['', 'All'],
  ['apartment', 'Apartments'],
  ['warehouse', 'Warehouses'],
  ['shop', 'Shops'],
] as const;
const statuses = [
  ['', 'All'],
  ['available', 'Available'],
  ['occupied', 'Occupied'],
] as const;

type Props = {
  type: PropertyType | '';
  status: Status | '';
  setType: (value: PropertyType | '') => void;
  setStatus: (value: Status | '') => void;
  onOpen: (id: number) => void;
};

// عرض الفلاتر والنتائج مع توضيح حالات الانتظار والخطأ والقائمة الفارغة
export function PropertiesScreen({
  type,
  status,
  setType,
  setStatus,
  onOpen,
}: Props) {
  const { result, retry } = usePropertyRequest<CardData[]>(
    listPath(type, status),
  );

  // إعادة كلا الفلترين للوضع الافتراضي
  function reset() {
    setType('');
    setStatus('');
  }

  return (
    <FlatList
      contentContainerStyle={s.content}
      data={result.state === 'ready' ? result.data : []}
      keyExtractor={item => String(item.id)}
      renderItem={({ item }) => <PropertyCard item={item} onOpen={onOpen} />}
      ListHeaderComponent={
        <View style={s.stack}>
          <Text accessibilityRole="header" style={s.title}>
            Rental properties
          </Text>
          <Text style={s.section}>Property type</Text>
          <View style={s.row}>
            {types.map(([value, label]) => (
              <Action
                key={label}
                label={label}
                selected={type === value}
                onPress={() => setType(value)}
              />
            ))}
          </View>
          <Text style={s.section}>Availability</Text>
          <View style={s.row}>
            {statuses.map(([value, label]) => (
              <Action
                key={label}
                label={label}
                selected={status === value}
                onPress={() => setStatus(value)}
              />
            ))}
          </View>
          <View style={s.row}>
            {(type !== '' || status !== '') && (
              <Action label="Reset filters" onPress={reset} />
            )}
          </View>
        </View>
      }
      ListEmptyComponent={
        <View style={s.stack}>
          {result.state === 'loading' && (
            <ActivityIndicator
              accessibilityLabel="Loading properties"
              color="#235A55"
            />
          )}
          {result.state === 'error' && (
            <>
              <Text accessibilityRole="alert" style={s.text}>
                Could not load properties. Check your connection.
              </Text>
              <Action label="Retry" onPress={retry} />
            </>
          )}
          {result.state === 'ready' && (
            <Text style={s.text}>No properties match your selection.</Text>
          )}
        </View>
      }
    />
  );
}
