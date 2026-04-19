import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SIZES } from '../constants/theme';
import WelcomeBanner from '../components/WelcomeBanner';
import StudentAvatar from '../components/StudentAvatar';
import ScoreBar from '../components/ScoreBar';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { PERFORMANCE_SCORES, REMARKS, RAHUL_KUMAR } from '../data/mockData';

export default function PerformanceDetailScreen({ navigation, route }) {
  const student = route.params?.student || RAHUL_KUMAR;
  const [showRemarks, setShowRemarks] = useState(false);

  const handleFinish = () => {
    setShowRemarks(true);
  };

  const handleOK = () => {
    setShowRemarks(false);
    navigation.navigate('SessionBooked', { student });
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

        {/* Section Header */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconBox}>
              <MaterialIcons name="chat" size={22} color={COLORS.white} />
              <View style={styles.checkBadge}>
                <MaterialIcons name="check" size={11} color={COLORS.white} />
              </View>
            </View>
            <View>
              <Text style={styles.sectionTitle}>Performance Evaluation</Text>
              <Text style={styles.sectionSubtitle}>Student Details</Text>
            </View>
            <View style={styles.sparkle}><Text style={{ fontSize: 18 }}>✦</Text></View>
          </View>
        </View>

        {/* Student Card */}
        <TouchableOpacity style={styles.studentCard} activeOpacity={0.8}>
          <StudentAvatar name={student.name} size={52} />
          <View style={styles.studentInfo}>
            <View style={styles.verifiedRow}>
              <Text style={styles.studentName}>{student.name}</Text>
              <MaterialIcons name="verified" size={16} color={COLORS.primary} style={{ marginLeft: 4 }} />
            </View>
            <View style={styles.infoRow}>
              <MaterialIcons name="badge" size={14} color={COLORS.textLight} />
              <Text style={styles.infoText}>{student.rollNo || 'SUC-12345'}</Text>
            </View>
            <View style={styles.infoRow}>
              <MaterialIcons name="phone" size={14} color={COLORS.textLight} />
              <Text style={styles.infoText}>{student.phone}</Text>
            </View>
          </View>
          <MaterialIcons name="chevron-right" size={20} color={COLORS.textSubtle} />
        </TouchableOpacity>

        {/* Score Bars */}
        {PERFORMANCE_SCORES.map((item) => (
          <ScoreBar
            key={item.id}
            label={item.label}
            score={item.score}
            maxScore={item.maxScore}
            rating={item.rating}
            grade={item.grade}
            icon={item.icon}
            color={item.color}
          />
        ))}

        <PrimaryButton title="Finish" onPress={handleFinish} style={styles.finishBtn} />
      </ScrollView>

      {/* Remarks Modal */}
      <Modal visible={showRemarks} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={{ fontSize: 22 }}>💡</Text>
              <Text style={styles.modalTitle}>Remarks</Text>
              <Text style={{ fontSize: 18 }}>✦</Text>
            </View>

            {REMARKS.map((remark, index) => (
              <View key={index} style={styles.remarkRow}>
                <MaterialIcons name="check-circle" size={18} color={COLORS.success} />
                <Text style={styles.remarkText}>{remark}</Text>
              </View>
            ))}

            <Text style={styles.closingNote}>
              Keep up the great work! Continue to develop and enhance these skills for future success.
            </Text>

            <TouchableOpacity style={styles.okBtn} onPress={handleOK} activeOpacity={0.85}>
              <Text style={styles.okBtnText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingBottom: 40,
  },
  sectionCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: 16,
    marginBottom: 10,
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
    position: 'relative',
  },
  checkBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  sectionSubtitle: {
    fontSize: SIZES.sm,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 1,
  },
  sparkle: {
    marginLeft: 'auto',
    opacity: 0.4,
  },
  studentCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    ...SHADOW.sm,
  },
  studentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  studentName: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  infoText: {
    fontSize: SIZES.sm,
    color: COLORS.textLight,
    marginLeft: 4,
  },
  finishBtn: {
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  modalCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xxl,
    padding: 24,
    ...SHADOW.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    gap: 10,
  },
  modalTitle: {
    fontSize: SIZES.xxl,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  remarkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  remarkText: {
    flex: 1,
    fontSize: SIZES.sm,
    color: COLORS.textDark,
    marginLeft: 10,
    lineHeight: 20,
  },
  closingNote: {
    fontSize: SIZES.sm,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 16,
  },
  okBtn: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: RADIUS.full,
    paddingVertical: 16,
    alignItems: 'center',
    ...SHADOW.md,
  },
  okBtnText: {
    color: COLORS.white,
    fontSize: SIZES.lg,
    fontWeight: '700',
  },
});
