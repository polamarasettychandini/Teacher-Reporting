import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SIZES } from '../constants/theme';
import WelcomeBanner from '../components/WelcomeBanner';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { YEARS } from '../data/mockData';

export default function SelectYearScreen({ navigation, route }) {
  const [selected, setSelected] = React.useState(null);

  const handleContinue = () => {
    if (selected) {
      navigation.navigate('SelectStudentGroup', { yearId: selected });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScreenHeader
        title="Selection Portal"
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <WelcomeBanner />

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconBox}>
              <MaterialIcons name="school" size={26} color={COLORS.white} />
            </View>
            <View>
              <Text style={styles.sectionTitle}>Select Year</Text>
              <Text style={styles.sectionSubtitle}>Pick the degree year</Text>
            </View>
            <View style={styles.sparkles}>
              <Text style={styles.sparkle}>✦</Text>
            </View>
          </View>
        </View>

        <View style={styles.yearGrid}>
          {YEARS.map((year) => {
            const isSelected = selected === year.id;
            return (
              <TouchableOpacity
                key={year.id}
                style={[styles.yearCard, isSelected && styles.yearCardSelected]}
                onPress={() => setSelected(year.id)}
                activeOpacity={0.8}
              >
                <YearBadge ordinal={year.ordinal} number={year.number} isSelected={isSelected} />
                <Text style={[styles.yearLabel, isSelected && styles.yearLabelSelected]}>
                  {year.label}
                </Text>
                <MaterialIcons
                  name="chevron-right"
                  size={18}
                  color={isSelected ? COLORS.primary : COLORS.textSubtle}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        <PrimaryButton
          title="Continue"
          onPress={handleContinue}
          style={styles.continueBtn}
          disabled={!selected}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function YearBadge({ ordinal, number, isSelected }) {
  return (
    <View style={styles.badgeContainer}>
      <View style={[styles.badgeOuter, isSelected && styles.badgeOuterSelected]}>
        <View style={[styles.badgeInner, isSelected && styles.badgeInnerSelected]}>
          <Text style={styles.badgeNumber}>{number}</Text>
          <Text style={styles.badgeOrdinal}>{ordinal.slice(-2)}</Text>
        </View>
      </View>
      <View style={styles.laurelLeft}>
        <Text style={[styles.laurelText, isSelected && styles.laurelSelected]}>❧</Text>
      </View>
      <View style={styles.laurelRight}>
        <Text style={[styles.laurelText, styles.laurelFlip, isSelected && styles.laurelSelected]}>❧</Text>
      </View>
    </View>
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
    paddingBottom: 32,
  },
  sectionCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 16,
    padding: 16,
    ...SHADOW.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionIconBox: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  sectionSubtitle: {
    fontSize: SIZES.sm,
    color: COLORS.textLight,
    marginTop: 1,
  },
  sparkles: {
    marginLeft: 'auto',
  },
  sparkle: {
    fontSize: 18,
    color: COLORS.primaryFaint,
  },
  yearGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 12,
  },
  yearCard: {
    width: '47%',
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
    ...SHADOW.sm,
  },
  yearCardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.backgroundLight,
  },
  badgeContainer: {
    position: 'relative',
    width: 44,
    height: 44,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeOuter: {
    width: 40,
    height: 44,
    backgroundColor: COLORS.primaryFaint,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ perspective: 200 }],
  },
  badgeOuterSelected: {
    backgroundColor: COLORS.primary,
  },
  badgeInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeInnerSelected: {},
  badgeNumber: {
    fontSize: SIZES.xl,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 22,
  },
  badgeOrdinal: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.white,
    lineHeight: 10,
  },
  laurelLeft: {
    position: 'absolute',
    left: -2,
    bottom: 2,
  },
  laurelRight: {
    position: 'absolute',
    right: -2,
    bottom: 2,
  },
  laurelText: {
    fontSize: 12,
    color: COLORS.gold,
  },
  laurelFlip: {
    transform: [{ scaleX: -1 }],
  },
  laurelSelected: {
    color: COLORS.gold,
  },
  yearLabel: {
    flex: 1,
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  yearLabelSelected: {
    color: COLORS.primary,
  },
  continueBtn: {
    marginHorizontal: 16,
    marginTop: 20,
  },
});
