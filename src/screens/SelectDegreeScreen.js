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
import { DEGREES } from '../data/mockData';

const DEGREE_ICONS = {
  BCA: { name: 'laptop-mac', color: '#7B35D5', bg: '#EDE8FF' },
  'B.Sc': { name: 'science', color: '#06B6D4', bg: '#CFFAFE' },
  'B.Tech': { name: 'settings', color: '#7B35D5', bg: '#EDE8FF' },
  BBA: { name: 'work', color: '#F59E0B', bg: '#FEF3C7' },
};

export default function SelectDegreeScreen({ navigation }) {
  const [selected, setSelected] = React.useState(null);

  const handleSelect = (degree) => {
    setSelected(degree.id);
  };

  const handleContinue = () => {
    if (selected) {
      navigation.navigate('SelectYear', { degreeId: selected });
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
              <MaterialIcons name="manage-search" size={26} color={COLORS.white} />
            </View>
            <View>
              <Text style={styles.sectionTitle}>Select Group</Text>
              <Text style={styles.sectionSubtitle}>Pick the degree program</Text>
            </View>
            <View style={styles.sparkle}>
              <Text style={{ fontSize: 18 }}>✦</Text>
            </View>
          </View>
        </View>

        {DEGREES.map((degree) => {
          const iconConfig = DEGREE_ICONS[degree.code] || { name: 'school', color: COLORS.primary, bg: COLORS.backgroundLight };
          const isSelected = selected === degree.id;
          return (
            <TouchableOpacity
              key={degree.id}
              style={[styles.degreeCard, isSelected && styles.degreeCardSelected]}
              onPress={() => handleSelect(degree)}
              activeOpacity={0.8}
            >
              <View style={[styles.degreeIconBox, { backgroundColor: iconConfig.bg }]}>
                <MaterialIcons name={iconConfig.name} size={28} color={iconConfig.color} />
              </View>
              <View style={styles.degreeTextBox}>
                <Text style={styles.degreeCode}>{degree.code}</Text>
                <Text style={styles.degreeName}>{degree.name}</Text>
              </View>
              <MaterialIcons
                name="chevron-right"
                size={22}
                color={isSelected ? COLORS.primary : COLORS.textSubtle}
              />
            </TouchableOpacity>
          );
        })}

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
    marginBottom: 12,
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
  sparkle: {
    marginLeft: 'auto',
    opacity: 0.4,
  },
  degreeCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
    ...SHADOW.sm,
  },
  degreeCardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.backgroundLight,
  },
  degreeIconBox: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  degreeTextBox: {
    flex: 1,
  },
  degreeCode: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  degreeName: {
    fontSize: SIZES.sm,
    color: COLORS.textLight,
    marginTop: 2,
  },
  continueBtn: {
    marginHorizontal: 16,
    marginTop: 16,
  },
});
