import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../constants/theme';

const AVATAR_COLORS = [
  '#7B35D5', '#5225C5', '#9B65F5', '#22C55E', '#F59E0B',
  '#EF4444', '#3B82F6', '#EC4899', '#14B8A6', '#F97316',
];

export default function StudentAvatar({ name = '', size = 44, style }) {
  const initial = name ? name.charAt(0).toUpperCase() : '?';
  const colorIndex = name.charCodeAt(0) % AVATAR_COLORS.length;
  const bgColor = AVATAR_COLORS[colorIndex];

  return (
    <View
      style={[
        styles.avatar,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: bgColor },
        style,
      ]}
    >
      <Text style={[styles.initial, { fontSize: size * 0.4 }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    color: COLORS.white,
    fontWeight: '700',
  },
});
