import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SIZES } from '../constants/theme';
import { TEACHER } from '../data/mockData';

export default function WelcomeBanner({ session }) {
  const sessionLabel = session || TEACHER.session;
  return (
    <View style={styles.container}>
      <View style={styles.illustrationBox}>
        <MaterialIcons name="laptop-mac" size={36} color={COLORS.primary} />
        <View style={styles.sparkle1} />
        <View style={styles.sparkle2} />
      </View>
      <View style={styles.textBox}>
        <Text style={styles.welcomeText}>Welcome, {TEACHER.name}</Text>
        <Text style={styles.systemText}>{TEACHER.system}</Text>
        <View style={styles.sessionBadge}>
          <Text style={styles.sessionText}>Session: {sessionLabel}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    ...SHADOW.md,
  },
  illustrationBox: {
    width: 72,
    height: 72,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    position: 'relative',
  },
  sparkle1: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primaryFaint,
  },
  sparkle2: {
    position: 'absolute',
    bottom: 10,
    left: 8,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primaryLight,
  },
  textBox: {
    flex: 1,
  },
  welcomeText: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 2,
  },
  systemText: {
    fontSize: SIZES.sm,
    color: COLORS.textMedium,
    marginBottom: 8,
  },
  sessionBadge: {
    backgroundColor: COLORS.backgroundLight,
    borderRadius: RADIUS.full,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sessionText: {
    fontSize: SIZES.sm,
    color: COLORS.textMedium,
    fontWeight: '500',
  },
});
