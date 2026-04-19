import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SIZES } from '../constants/theme';
import StudentAvatar from '../components/StudentAvatar';
import ScreenHeader from '../components/ScreenHeader';
import { SCANNED_STUDENT } from '../data/mockData';

export default function ScanStudentScreen({ navigation }) {
  const [scanned, setScanned] = useState(false);
  const [student, setStudent] = useState(null);

  const handleBack = () => navigation.goBack();

  const handleScan = () => {
    setStudent(SCANNED_STUDENT);
    setScanned(true);
  };

  const handleRescan = () => {
    setScanned(false);
    setStudent(null);
  };

  const handleContinue = () => {
    navigation.navigate('Attendance', { student });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScreenHeader
        title="Scan Student"
        showBack
        onBack={handleBack}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* QR Scanner Viewfinder */}
        <View style={styles.scannerContainer}>
          <View style={styles.scannerFrame}>
            <View style={styles.cornerTL} />
            <View style={styles.cornerTR} />
            <View style={styles.cornerBL} />
            <View style={styles.cornerBR} />

            {scanned ? (
              <View style={styles.scannedOverlay}>
                <MaterialIcons name="check-circle" size={60} color={COLORS.success} />
                <Text style={styles.scannedText}>Scanned!</Text>
              </View>
            ) : (
              <View style={styles.qrPlaceholder}>
                <View style={styles.qrGrid}>
                  {Array.from({ length: 7 }).map((_, row) =>
                    Array.from({ length: 7 }).map((__, col) => (
                      <View
                        key={`${row}-${col}`}
                        style={[
                          styles.qrCell,
                          shouldFill(row, col) && styles.qrCellFilled,
                        ]}
                      />
                    ))
                  )}
                </View>
                <TouchableOpacity style={styles.scanBtn} onPress={handleScan} activeOpacity={0.8}>
                  <MaterialIcons name="qr-code-scanner" size={22} color={COLORS.white} />
                  <Text style={styles.scanBtnText}>Tap to Scan</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* Student Identified Card */}
        {scanned && student && (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Student Identified!</Text>

            <View style={styles.studentRow}>
              <StudentAvatar name={student.name} size={52} />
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

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <View style={styles.detailIconBox}>
                <MaterialIcons name="email" size={16} color={COLORS.primary} />
              </View>
              <Text style={styles.detailText}>{student.email}</Text>
            </View>
            <View style={styles.detailRow}>
              <View style={styles.detailIconBox}>
                <MaterialIcons name="add" size={16} color={COLORS.primary} />
              </View>
              <Text style={styles.detailText}>{student.phone}</Text>
            </View>

            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.rescanBtn} onPress={handleRescan} activeOpacity={0.8}>
                <MaterialIcons name="search" size={18} color={COLORS.primary} />
                <Text style={styles.rescanBtnText}>Rescan</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.continueBtn} onPress={handleContinue} activeOpacity={0.85}>
                <Text style={styles.continueBtnText}>Continue</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// Simple deterministic QR-like pattern
function shouldFill(row, col) {
  const pattern = [
    [1, 1, 1, 0, 1, 1, 1],
    [1, 0, 1, 0, 1, 0, 1],
    [1, 1, 1, 0, 1, 1, 1],
    [0, 1, 0, 1, 0, 0, 1],
    [1, 1, 1, 0, 1, 1, 1],
    [1, 0, 1, 0, 1, 0, 1],
    [1, 1, 1, 0, 1, 1, 1],
  ];
  return pattern[row]?.[col] === 1;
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
    alignItems: 'center',
    paddingBottom: 40,
  },
  scannerContainer: {
    width: '100%',
    backgroundColor: COLORS.background,
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 24,
  },
  scannerFrame: {
    width: 240,
    height: 240,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    ...SHADOW.lg,
  },
  cornerTL: {
    position: 'absolute', top: 8, left: 8,
    width: 28, height: 28,
    borderTopWidth: 3, borderLeftWidth: 3,
    borderColor: COLORS.primary,
    borderTopLeftRadius: 4,
  },
  cornerTR: {
    position: 'absolute', top: 8, right: 8,
    width: 28, height: 28,
    borderTopWidth: 3, borderRightWidth: 3,
    borderColor: COLORS.primary,
    borderTopRightRadius: 4,
  },
  cornerBL: {
    position: 'absolute', bottom: 8, left: 8,
    width: 28, height: 28,
    borderBottomWidth: 3, borderLeftWidth: 3,
    borderColor: COLORS.primary,
    borderBottomLeftRadius: 4,
  },
  cornerBR: {
    position: 'absolute', bottom: 8, right: 8,
    width: 28, height: 28,
    borderBottomWidth: 3, borderRightWidth: 3,
    borderColor: COLORS.primary,
    borderBottomRightRadius: 4,
  },
  qrPlaceholder: {
    alignItems: 'center',
  },
  qrGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 112,
    marginBottom: 16,
  },
  qrCell: {
    width: 16,
    height: 16,
    backgroundColor: 'transparent',
  },
  qrCellFilled: {
    backgroundColor: COLORS.textDark,
  },
  scanBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: 8,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  scanBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: SIZES.sm,
  },
  scannedOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scannedText: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.success,
    marginTop: 8,
  },
  resultCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xxl,
    marginHorizontal: 16,
    padding: 20,
    width: '91%',
    ...SHADOW.lg,
  },
  resultTitle: {
    fontSize: SIZES.xl,
    fontWeight: '800',
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: 16,
  },
  studentRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailIconBox: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  detailText: {
    fontSize: SIZES.sm,
    color: COLORS.textMedium,
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  rescanBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.full,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    gap: 6,
    backgroundColor: COLORS.white,
    ...SHADOW.sm,
  },
  rescanBtnText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: SIZES.base,
  },
  continueBtn: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    borderRadius: RADIUS.full,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.md,
  },
  continueBtnText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: SIZES.base,
  },
});
