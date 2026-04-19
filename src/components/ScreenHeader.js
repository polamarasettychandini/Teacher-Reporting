import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

/**
 * Reusable screen header with optional back button.
 * Props:
 *  - title: string
 *  - showBack: bool (default false)
 *  - onBack: function
 *  - rightElement: React node (optional)
 */
export default function ScreenHeader({ title, showBack = false, onBack, rightElement }) {
  return (
    <View style={styles.header}>
      {showBack ? (
        <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.7}>
          <View style={styles.backCircle}>
            <MaterialIcons name="arrow-back-ios" size={18} color={COLORS.white} style={{ marginLeft: 3 }} />
          </View>
        </TouchableOpacity>
      ) : (
        <View style={styles.side} />
      )}

      <Text style={styles.title} numberOfLines={1}>{title}</Text>

      <View style={styles.side}>
        {rightElement || null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 12,
    paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    width: 38,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    color: COLORS.white,
    fontSize: SIZES.xl,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  side: {
    width: 38,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});
