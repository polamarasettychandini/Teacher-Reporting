import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SIZES } from '../constants/theme';
import StarRating from './StarRating';

export default function ScoreBar({ label, score, maxScore, rating, grade, icon, color, onPress }) {
  const percentage = (score / maxScore) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <View style={[styles.iconCircle, { backgroundColor: `${color}22` }]}>
          <MaterialIcons name={icon} size={22} color={color} />
        </View>
        <View style={styles.checkBadge}>
          <MaterialIcons name="check-circle" size={16} color={COLORS.success} />
        </View>
      </View>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.label}>{label}</Text>
          <Text style={[styles.score, { color: COLORS.success }]}>{score} / {maxScore}</Text>
        </View>
        <StarRating rating={rating} size={18} readonly />
        <View style={styles.barBg}>
          <View style={[styles.barFill, { width: `${percentage}%`, backgroundColor: color }]} />
        </View>
        <Text style={styles.grade}>{grade}</Text>
      </View>
      <MaterialIcons name="chevron-right" size={20} color={COLORS.textSubtle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    ...SHADOW.sm,
  },
  iconBox: {
    position: 'relative',
    marginRight: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.full,
  },
  content: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  label: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  score: {
    fontSize: SIZES.base,
    fontWeight: '700',
  },
  barBg: {
    height: 6,
    backgroundColor: COLORS.backgroundLight,
    borderRadius: RADIUS.full,
    marginTop: 6,
    marginBottom: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: RADIUS.full,
  },
  grade: {
    fontSize: SIZES.xs,
    color: COLORS.textLight,
    fontWeight: '500',
  },
});
