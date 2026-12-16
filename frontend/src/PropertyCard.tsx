import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import type { CardData } from './properties';
import { Availability, rent, s } from './ui';

// عرض ملخص العقار وإرسال معرّفه عند فتح البطاقة
export function PropertyCard({
  item,
  onOpen,
}: {
  item: CardData;
  onOpen: (id: number) => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      style={s.card}
      onPress={() => onOpen(item.id)}
    >
      <Image source={{ uri: item.image }} style={s.image} />
      <View style={s.cardBody}>
        <Availability status={item.status} />
        <Text style={s.cardTitle}>{item.title}</Text>
        <Text style={s.text}>
          {item.city} · {item.type} · {Number(item.area)} m²
        </Text>
        <Text style={s.section}>
          {rent(item.monthly_rent, item.currency)} / month
        </Text>
      </View>
    </Pressable>
  );
}
