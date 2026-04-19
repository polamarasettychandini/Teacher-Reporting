import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SIZES } from '../constants/theme';
import ScreenHeader from '../components/ScreenHeader';
import { INSTRUCTIONS } from '../data/mockData';

export default function InstructionsScreen({ navigation, route }) {
  const { group } = route.params || {};

  const handleBack = () => navigation.goBack();

  const handleNext = () => {
    navigation.navigate('SelectStudentGroup', { group });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScreenHeader
        title="Instructions"
        showBack
        onBack={handleBack}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.illustrationBox}>
          <View style={styles.deskScene}>
            <MaterialIcons name="menu-book" size={44} color={COLORS.primary} />
            <View style={styles.lampDecor}>
              <MaterialIcons name="lightbulb" size={24} color={COLORS.gold} />
            </View>
          </View>
        </View>

        <View style={styles.instructionCard}>
          <View style={styles.instructionHeader}>
            <View style={styles.bulbIcon}>
              <Text style={{ fontSize: 20 }}>💡</Text>
            </View>
            <Text style={styles.instructionTitle}>Instructions</Text>
          </View>

          <View style={styles.divider} />

          {INSTRUCTIONS.map((item, index) => (
            <View key={index} style={styles.instructionRow}>
              <View style={styles.checkCircle}>
                <MaterialIcons name="check" size={14} color={COLORS.white} />
              </View>
              <Text style={styles.instructionText}>{item}</Text>
            </View>
          ))}

          <View style={styles.nextWrapper}>
            <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
              <Text style={styles.nextBtnText}>Next</Text>
              <MaterialIcons name="chevron-right" size={22} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  scroll: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 40,
    alignItems: 'center',
  },
  illustrationBox: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: COLORS.background,
  },
  deskScene: {
    width: 140,
    height: 140,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.md,
    position: 'relative',
  },
  lampDecor: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  instructionCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xxl,
    marginHorizontal: 16,
    padding: 24,
    width: '91%',
    ...SHADOW.lg,
  },
  instructionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    justifyContent: 'center',
  },
  bulbIcon: {
    marginRight: 8,
  },
  instructionTitle: {
    fontSize: SIZES.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 16,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundLight,
    borderRadius: RADIUS.lg,
    padding: 14,
    marginBottom: 10,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  instructionText: {
    flex: 1,
    fontSize: SIZES.base,
    color: COLORS.textDark,
    fontWeight: '500',
  },
  nextWrapper: {
    marginTop: 20,
  },
  nextBtn: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: RADIUS.full,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.md,
  },
  nextBtnText: {
    color: COLORS.white,
    fontSize: SIZES.lg,
    fontWeight: '700',
    marginRight: 4,
  },
});
