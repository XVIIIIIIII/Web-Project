import React from 'react';
import { ActivityIndicator, Image, ScrollView, Text, View } from 'react-native';
import { Details, usePropertyRequest } from './properties';
import { Action, Availability, rent, s } from './ui';

// جلب السجل الكامل بمعرّفه مع توفير الرجوع في جميع حالات الطلب
export function DetailsScreen({
  id,
  onBack,
}: {
  id: number;
  onBack: () => void;
}) {
  const { result, retry } = usePropertyRequest<Details>('/properties/' + id);
  const item = result.state === 'ready' ? result.data : null;

  return (
    <ScrollView contentContainerStyle={s.content}>
      <View style={s.row}>
        <Action label="Back to properties" onPress={onBack} />
      </View>
      {result.state === 'loading' && (
        <ActivityIndicator
          accessibilityLabel="Loading details"
          color="#235A55"
        />
      )}
      {result.state === 'error' && (
        <>
          <Text accessibilityRole="alert" style={s.text}>
            Could not load property details.
          </Text>
          <Action label="Retry" onPress={retry} />
        </>
      )}
      {item && (
        <>
          <Image source={{ uri: item.image }} style={s.image} />
          <Availability status={item.status} />
          <Text accessibilityRole="header" style={s.title}>
            {item.title}
          </Text>
          <Text style={s.text}>
            {item.type} · {item.address}, {item.city}
          </Text>
          <Text style={s.cardTitle}>
            {rent(item.monthly_rent, item.currency)} / month
          </Text>
          <Text style={s.text}>{item.description}</Text>
          <View style={s.card}>
            <View style={s.cardBody}>
              <Text style={s.section}>Property details</Text>
              <Text style={s.text}>Area: {Number(item.area)} m²</Text>
              {/* إظهار القيم المتاحة بما فيها الصفر وحالة العقار غير المفروش */}
              {item.bedrooms !== null && (
                <Text style={s.text}>Bedrooms: {item.bedrooms}</Text>
              )}
              {item.bathrooms !== null && (
                <Text style={s.text}>Bathrooms: {item.bathrooms}</Text>
              )}
              {item.floor !== null && (
                <Text style={s.text}>Floor: {item.floor}</Text>
              )}
              {item.is_furnished !== null && (
                <Text style={s.text}>
                  {item.is_furnished ? 'Furnished' : 'Not furnished'}
                </Text>
              )}
              {item.contact_number !== null && (
                <Text style={s.text}>Contact: {item.contact_number}</Text>
              )}
            </View>
          </View>
        </>
      )}
    </ScrollView>
  );
}
