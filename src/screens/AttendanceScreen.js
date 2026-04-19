import React, { useState } from 'react';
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
import StudentAvatar from '../components/StudentAvatar';
import ScreenHeader from '../components/ScreenHeader';
import { SCANNED_STUDENT } from '../data/mockData';

export default function AttendanceScreen({ navigation, route }) {
  const student = route.params?.student || SCANNED_STUDENT;
  const [checkInTime, setCheckInTime] = useState(null);
  const [checkOutTime, setCheckOutTime] = useState(null);

  const sessionDate = '10 Feb 2026';
  const sessionTime = '10:00 AM';

  const getCurrentTime = () => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
  };

  const handleCheckIn = () => {
    if (!checkInTime) {
      setCheckInTime(getCurrentTime());
    }
  };

  const handleCheckOut = () => {
    if (checkInTime && !checkOutTime) {
      setCheckOutTime(getCurrentTime());
      setTimeout(() => {
        navigation.navigate('PerformanceEvaluation', { student });
      }, 800);
    }
  };

  const handleEdit = () => {};

  const isPresent = !!checkInTime;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScreenHeader
        title="Attendance"
        showBack
        onBack={() => navigation.goBack()}
      />

      <View style={styles.background}>
        {/* Student Profile Card */}
        <View style={styles.profileCard}>
          <StudentAvatar name={student.name} size={60} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{student.name}</Text>
            <View style={styles.infoRow}>
              <MaterialIcons name="email" size={14} color={COLORS.primary} />
              <Text style={styles.infoText}>{student.email}</Text>
            </View>
            <View style={styles.infoRow}>
              <MaterialIcons name="phone" size={14} color={COLORS.primary} />
              <Text style={styles.infoText}>{student.phone}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={handleEdit}>
            <MaterialIcons name="edit" size={18} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* Session Info */}
        <View style={styles.sessionCard}>
          <View style={styles.sessionRow}>
            <View style={styles.sessionIconBox}>
              <MaterialIcons name="event" size={16} color={COLORS.primary} />
            </View>
            <Text style={styles.sessionLabel}>Session Date:</Text>
            <Text style={styles.sessionValue}>{sessionDate}</Text>
          </View>
          <View style={styles.sessionRow}>
            <View style={styles.sessionIconBox}>
              <MaterialIcons name="access-time" size={16} color={COLORS.primaryLight} />
            </View>
            <Text style={styles.sessionLabel}>Time:</Text>
            <Text style={styles.sessionValue}>{sessionTime}</Text>
          </View>
        </View>

        {/* Attendance Table */}
        <View style={styles.tableCard}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableCol, { flex: 1.5 }]}>Attendence Status</Text>
            <Text style={styles.tableCol}>Check-in</Text>
            <Text style={styles.tableCol}>Check-Out</Text>
          </View>
          <View style={styles.tableDivider} />
          <View style={styles.tableRow}>
            <View style={[styles.tableCell, { flex: 1.5 }]}>
              {isPresent ? (
                <View style={styles.presentBadge}>
                  <MaterialIcons name="check" size={14} color={COLORS.white} />
                  <Text style={styles.presentText}>Present</Text>
                </View>
              ) : (
                <View style={styles.absentBadge}>
                  <Text style={styles.absentText}>Absent</Text>
                </View>
              )}
            </View>
            <View style={styles.tableCell}>
              <Text style={styles.timeText}>{checkInTime || '—: —'}</Text>
            </View>
            <View style={styles.tableCell}>
              <Text style={styles.timeText}>{checkOutTime || '—: —'}</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.checkInBtn, checkInTime && styles.btnDisabled]}
            onPress={handleCheckIn}
            activeOpacity={0.85}
            disabled={!!checkInTime}
          >
            <MaterialIcons name="check-circle" size={22} color={COLORS.white} />
            <Text style={styles.checkBtnText}>Check In</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.checkOutBtn, (!checkInTime || checkOutTime) && styles.btnDisabled]}
            onPress={handleCheckOut}
            activeOpacity={0.85}
            disabled={!checkInTime || !!checkOutTime}
          >
            <MaterialIcons name="cancel" size={22} color={COLORS.white} />
            <Text style={styles.checkBtnText}>Check Out</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  background: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
  },
  profileCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    ...SHADOW.md,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },
  profileName: {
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
  editBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sessionCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: 14,
    marginBottom: 12,
    ...SHADOW.sm,
  },
  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sessionIconBox: {
    width: 26,
    height: 26,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  sessionLabel: {
    fontSize: SIZES.sm,
    color: COLORS.textMedium,
    fontWeight: '500',
    marginRight: 6,
  },
  sessionValue: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  tableCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: 16,
    flex: 1,
    marginBottom: 16,
    ...SHADOW.sm,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingBottom: 10,
  },
  tableCol: {
    flex: 1,
    fontSize: SIZES.sm,
    fontWeight: '600',
    color: COLORS.textMedium,
  },
  tableDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 12,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tableCell: {
    flex: 1,
    paddingRight: 4,
  },
  presentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success,
    borderRadius: RADIUS.full,
    paddingVertical: 6,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
  },
  presentText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: SIZES.sm,
    marginLeft: 4,
  },
  absentBadge: {
    backgroundColor: COLORS.dangerLight,
    borderRadius: RADIUS.full,
    paddingVertical: 6,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
  },
  absentText: {
    color: COLORS.danger,
    fontWeight: '700',
    fontSize: SIZES.sm,
  },
  timeText: {
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.textDark,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  checkInBtn: {
    flex: 1,
    backgroundColor: COLORS.success,
    borderRadius: RADIUS.full,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...SHADOW.md,
  },
  checkOutBtn: {
    flex: 1,
    backgroundColor: COLORS.danger,
    borderRadius: RADIUS.full,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...SHADOW.md,
  },
  btnDisabled: {
    opacity: 0.5,
  },
  checkBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: SIZES.base,
  },
});
