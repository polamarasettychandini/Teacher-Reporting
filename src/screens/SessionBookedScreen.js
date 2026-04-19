import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SIZES } from '../constants/theme';
import StudentAvatar from '../components/StudentAvatar';
import PrimaryButton from '../components/PrimaryButton';
import { SCANNED_STUDENT } from '../data/mockData';

export default function SessionBookedScreen({ navigation, route }) {
  const student = route.params?.student || SCANNED_STUDENT;
  const topic = 'Communication Skills';
  const date = '10 Feb 2026';
  const time = '10:00 AM';

  const handleDone = () => {
    navigation.navigate('SelectionPortal');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Session Booked!</Text>
        <View style={styles.sparkleRow}>
          <Text style={styles.sparkle}>✦</Text>
          <Text style={[styles.sparkle, styles.sparkleSm]}>✦</Text>
          <Text style={styles.sparkle}>✦</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Success Check */}
        <View style={styles.checkContainer}>
          <View style={styles.checkOuter}>
            <View style={styles.checkInner}>
              <MaterialIcons name="check" size={44} color={COLORS.white} />
            </View>
          </View>
          <View style={styles.sparkleTop}>
            <Text style={{ fontSize: 14, color: COLORS.gold }}>✦</Text>
          </View>
          <View style={styles.sparkleRight}>
            <Text style={{ fontSize: 10, color: COLORS.primaryFaint }}>✦</Text>
          </View>
        </View>

        {/* Details Card */}
        <View style={styles.detailsCard}>
          {/* Student Info */}
          <View style={styles.studentRow}>
            <StudentAvatar name={student.name} size={56} />
            <View style={styles.studentInfo}>
              <Text style={styles.studentName}>{student.name}</Text>
              <View style={styles.infoRow}>
                <MaterialIcons name="email" size={14} color={COLORS.primary} />
                <Text style={styles.infoText}>{student.email}</Text>
              </View>
              <View style={styles.infoRow}>
                <MaterialIcons name="phone" size={14} color={COLORS.primary} />
                <Text style={styles.infoText}>{student.phone}</Text>
              </View>
            </View>
          </View>

          {/* Session Info Box */}
          <View style={styles.sessionBox}>
            <Text style={styles.topicLabel}>
              Topic: <Text style={styles.topicValue}>{topic}</Text>
            </Text>

            <View style={styles.sessionDetail}>
              <View style={styles.illustrationBox}>
                <MaterialIcons name="chat" size={32} color={COLORS.primary} />
                <MaterialIcons name="edit" size={16} color={COLORS.primaryLight} style={styles.editIcon} />
              </View>
              <View style={styles.sessionDates}>
                <View style={styles.sessionRow}>
                  <MaterialIcons name="calendar-today" size={16} color={COLORS.primary} />
                  <Text style={styles.sessionDateText}>Date: {date}</Text>
                </View>
                <View style={styles.sessionRow}>
                  <MaterialIcons name="access-time" size={16} color={COLORS.primaryLight} />
                  <Text style={styles.sessionDateText}>Time: {time}</Text>
                </View>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.sessionRow}>
              <MaterialIcons name="calendar-today" size={16} color={COLORS.primary} />
              <Text style={styles.sessionDateText}>Date: {date}</Text>
            </View>
            <View style={styles.sessionRow}>
              <MaterialIcons name="access-time" size={16} color={COLORS.primaryLight} />
              <Text style={styles.sessionDateText}>Time: {time}</Text>
            </View>

            <View style={styles.calendarDecor}>
              <View style={styles.calendarBox}>
                <Text style={styles.calendarNum}>10</Text>
              </View>
              <MaterialIcons name="alarm" size={18} color={COLORS.gold} style={{ marginTop: 4 }} />
            </View>
          </View>

          {/* Confirmation Note */}
          <View style={styles.confirmNote}>
            <Text style={styles.confirmText}>
              Your session has been <Text style={styles.confirmBold}>successfully booked.</Text>{'\n'}
              A confirmation email has been sent to:
            </Text>
            <Text style={styles.confirmEmail}>{student.email}</Text>
          </View>
        </View>

        <PrimaryButton title="Done" onPress={handleDone} style={styles.doneBtn} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    alignItems: 'center',
    paddingTop: 8,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: SIZES.xl,
    fontWeight: '700',
  },
  sparkleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  sparkle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
  },
  sparkleSm: {
    fontSize: 10,
  },
  scroll: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    alignItems: 'center',
  },
  checkContainer: {
    position: 'relative',
    marginVertical: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOuter: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(34,197,94,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkInner: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.md,
  },
  sparkleTop: {
    position: 'absolute',
    top: -10,
    right: 10,
  },
  sparkleRight: {
    position: 'absolute',
    top: 10,
    right: -8,
  },
  detailsCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xxl,
    padding: 20,
    width: '100%',
    ...SHADOW.lg,
    marginBottom: 16,
  },
  studentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: 16,
  },
  studentInfo: {
    flex: 1,
    marginLeft: 14,
  },
  studentName: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  infoText: {
    fontSize: SIZES.sm,
    color: COLORS.textMedium,
    marginLeft: 4,
  },
  sessionBox: {
    backgroundColor: COLORS.backgroundLight,
    borderRadius: RADIUS.xl,
    padding: 14,
    marginBottom: 16,
    position: 'relative',
  },
  topicLabel: {
    fontSize: SIZES.sm,
    color: COLORS.textMedium,
    marginBottom: 10,
  },
  topicValue: {
    fontWeight: '700',
    color: COLORS.textDark,
    fontSize: SIZES.base,
  },
  sessionDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  illustrationBox: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.cardBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    position: 'relative',
    ...SHADOW.sm,
  },
  editIcon: {
    position: 'absolute',
    bottom: 4,
    right: 4,
  },
  sessionDates: {
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 10,
  },
  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sessionDateText: {
    fontSize: SIZES.sm,
    fontWeight: '600',
    color: COLORS.textDark,
    marginLeft: 6,
  },
  calendarDecor: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    alignItems: 'center',
  },
  calendarBox: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.cardBg,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.sm,
  },
  calendarNum: {
    fontSize: SIZES.lg,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  confirmNote: {
    alignItems: 'center',
  },
  confirmText: {
    fontSize: SIZES.sm,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 20,
  },
  confirmBold: {
    fontWeight: '700',
    color: COLORS.textDark,
  },
  confirmEmail: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 4,
  },
  doneBtn: {
    width: '100%',
  },
});
