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

const PORTAL_CARDS = [
  {
    id: 'session',
    title: 'Select Session',
    subtitle: 'Choose the session topic',
    icon: 'calendar-today',
    iconBg: '#7B35D5',
    buttonLabel: 'Login',
    route: 'SelectSession',
  },
  {
    id: 'year',
    title: 'Select Year',
    subtitle: 'Pick the academic year',
    icon: 'school',
    iconBg: '#6B4EFF',
    buttonLabel: 'Select',
    route: 'SelectYear',
  },
  {
    id: 'group',
    title: 'Select Group',
    subtitle: 'Search and pick a student group',
    icon: 'manage-search',
    iconBg: '#4BA8F5',
    buttonLabel: 'Select',
    route: 'SelectDegree',
  },
  {
    id: 'scan',
    title: 'Scan Student',
    subtitle: 'Scan a QR code to identify a student',
    icon: 'qr-code-scanner',
    iconBg: '#7B35D5',
    buttonLabel: 'Select',
    route: 'ScanStudent',
  },
];

export default function SelectionPortalScreen({ navigation }) {
  const handleCardPress = (route) => {
    navigation.navigate(route);
  };

  const handleContinue = () => {
    navigation.navigate('SelectSession');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScreenHeader title="Selection Portal" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <WelcomeBanner />

        <View style={styles.cardsGrid}>
          {PORTAL_CARDS.map((card) => (
            <PortalCard
              key={card.id}
              card={card}
              onPress={() => handleCardPress(card.route)}
            />
          ))}
        </View>

        <PrimaryButton
          title="Continue"
          onPress={handleContinue}
          style={styles.continueBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function PortalCard({ card, onPress }) {
  return (
    <View style={styles.cardWrapper}>
      <View style={styles.card}>
        <View style={[styles.cardIconBox, { backgroundColor: card.iconBg }]}>
          <MaterialIcons name={card.icon} size={30} color={COLORS.white} />
        </View>
        <Text style={styles.cardTitle}>{card.title}</Text>
        <Text style={styles.cardSubtitle}>{card.subtitle}</Text>

        <TouchableOpacity style={styles.cardButton} onPress={onPress} activeOpacity={0.8}>
          <Text style={styles.cardButtonText}>{card.buttonLabel}</Text>
          <MaterialIcons name="chevron-right" size={16} color={COLORS.primary} />
        </TouchableOpacity>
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
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    marginTop: 8,
    gap: 12,
  },
  cardWrapper: {
    width: '47%',
  },
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: 16,
    ...SHADOW.md,
  },
  cardIconBox: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: SIZES.xs,
    color: COLORS.textLight,
    lineHeight: 16,
    marginBottom: 14,
  },
  cardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundLight,
    borderRadius: RADIUS.full,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  cardButtonText: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
    fontWeight: '600',
    marginRight: 2,
  },
  continueBtn: {
    marginHorizontal: 16,
    marginTop: 20,
  },
});
