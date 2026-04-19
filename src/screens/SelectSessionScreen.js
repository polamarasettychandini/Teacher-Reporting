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
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { SESSIONS } from '../data/mockData';

export default function SelectSessionScreen({ navigation }) {
  const [selected, setSelected] = React.useState(null);

  const handleBack = () => navigation.goBack();

  const handleContinue = () => {
    if (selected !== null) {
      const session = SESSIONS.find((s) => s.id === selected);
      navigation.navigate('SelectDegree', { session });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScreenHeader
        title="Select Session"
        showBack
        onBack={handleBack}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dateCard}>
          <View style={styles.dateInfo}>
            <Text style={styles.dateLabel}>Session Date:</Text>
            <Text style={styles.dateValue}>10 Feb 2026</Text>
          </View>
          <Text style={styles.timeValue}>Time: 10:00 AM</Text>
          <View style={styles.calendarIcon}>
            <MaterialIcons name="calendar-today" size={28} color={COLORS.gold} />
          </View>
        </View>

        {SESSIONS.map((session) => {
          const isSelected = selected === session.id;
          return (
            <View key={session.id} style={[styles.sessionCard, isSelected && styles.sessionCardSelected]}>
              <View style={styles.sessionTop}>
                <Text style={styles.sessionTopic}>Topic: <Text style={styles.sessionTopicBold}>{session.topic}</Text></Text>
              </View>
              <View style={styles.sessionBody}>
                <View style={styles.sessionIllustration}>
                  <MaterialIcons
                    name={session.icon}
                    size={36}
                    color={session.icon === 'emoji-events' ? COLORS.gold : COLORS.primary}
                  />
                </View>
                <View style={styles.sessionDetails}>
                  <View style={styles.detailRow}>
                    <MaterialIcons name="calendar-today" size={16} color={COLORS.primary} />
                    <Text style={styles.detailText}>Date: {session.date}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <MaterialIcons name="access-time" size={16} color={COLORS.primaryLight} />
                    <Text style={styles.detailText}>Time: {session.time}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={[styles.selectBtn, isSelected && styles.selectBtnSelected]}
                  onPress={() => setSelected(session.id)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.selectBtnText}>{isSelected ? 'Selected' : 'Select'}</Text>
                  <MaterialIcons name="chevron-right" size={16} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            </View>
          );
        })}

        <View style={styles.continueBtnWrapper}>
          <PrimaryButton
            title="Continue"
            onPress={handleContinue}
            disabled={!selected}
          />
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
    padding: 16,
    paddingBottom: 32,
  },
  dateCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    ...SHADOW.sm,
  },
  dateInfo: {
    flex: 1,
  },
  dateLabel: {
    fontSize: SIZES.sm,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  dateValue: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  timeValue: {
    fontSize: SIZES.sm,
    color: COLORS.textMedium,
    fontWeight: '500',
    marginRight: 12,
  },
  calendarIcon: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sessionCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    marginBottom: 14,
    padding: 16,
    borderWidth: 1.5,
    borderColor: 'transparent',
    ...SHADOW.md,
  },
  sessionCardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.backgroundLight,
  },
  sessionTop: {
    marginBottom: 12,
  },
  sessionTopic: {
    fontSize: SIZES.base,
    color: COLORS.textMedium,
  },
  sessionTopicBold: {
    fontWeight: '700',
    color: COLORS.textDark,
  },
  sessionBody: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sessionIllustration: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  sessionDetails: {
    flex: 1,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: SIZES.sm,
    color: COLORS.textMedium,
    marginLeft: 6,
    fontWeight: '500',
  },
  selectBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectBtnSelected: {
    backgroundColor: COLORS.primaryDark,
  },
  selectBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: SIZES.sm,
    marginRight: 2,
  },
  continueBtnWrapper: {
    marginTop: 8,
  },
});
