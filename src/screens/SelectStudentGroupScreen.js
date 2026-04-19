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
import StudentAvatar from '../components/StudentAvatar';
import ScreenHeader from '../components/ScreenHeader';
import { STUDENT_GROUPS } from '../data/mockData';

export default function SelectStudentGroupScreen({ navigation }) {
  const [selected, setSelected] = React.useState(null);
  const academicYear = '2025-2026';

  const handleContinue = () => {
    if (selected !== null) {
      const group = STUDENT_GROUPS.find((g) => g.id === selected);
      navigation.navigate('Instructions', { group });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScreenHeader
        title="Select Group"
        showBack
        onBack={() => navigation.goBack()}
      />

      <View style={styles.yearBanner}>
        <MaterialIcons name="search" size={20} color={COLORS.primary} />
        <Text style={styles.yearText}>Academic Year: {academicYear}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {STUDENT_GROUPS.map((group) => {
          const isSelected = selected === group.id;
          const previewStudents = group.students.slice(0, 4);
          const previewNames = group.students.slice(0, 3).map((s) => s.name);

          return (
            <View
              key={group.id}
              style={[styles.groupCard, isSelected && styles.groupCardSelected]}
            >
              <View style={styles.groupTop}>
                <View style={styles.groupInfo}>
                  <Text style={styles.groupLabel}>{group.label}</Text>
                  <View style={styles.avatarRow}>
                    {previewStudents.map((s, idx) => (
                      <StudentAvatar
                        key={s.id}
                        name={s.name}
                        size={32}
                        style={[styles.avatarOverlap, { marginLeft: idx === 0 ? 0 : -10, zIndex: previewStudents.length - idx }]}
                      />
                    ))}
                  </View>
                  <Text style={styles.studentCount}>{group.studentCount} students</Text>
                  {previewNames.map((name, idx) => (
                    <Text key={idx} style={styles.studentName}>{name}</Text>
                  ))}
                </View>

                <TouchableOpacity
                  style={[styles.selectBtn, isSelected && styles.selectBtnSelected]}
                  onPress={() => setSelected(group.id)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.selectBtnText}>
                    {isSelected ? 'Selected' : 'Select'}
                  </Text>
                  <MaterialIcons name="chevron-right" size={16} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            </View>
          );
        })}

        <PrimaryButton
          title="Continue"
          onPress={handleContinue}
          style={styles.continueBtn}
          disabled={selected === null}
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
  yearBanner: {
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginTop: 0,
    borderRadius: RADIUS.xl,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOW.sm,
    marginBottom: 0,
  },
  yearText: {
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.textDark,
    marginLeft: 10,
  },
  scroll: {
    flex: 1,
    backgroundColor: COLORS.background,
    marginTop: 12,
    borderTopLeftRadius: RADIUS.xxl,
    borderTopRightRadius: RADIUS.xxl,
  },
  scrollContent: {
    paddingTop: 16,
    paddingBottom: 32,
  },
  groupCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderWidth: 1.5,
    borderColor: 'transparent',
    ...SHADOW.md,
  },
  groupCardSelected: {
    borderColor: COLORS.primary,
  },
  groupTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  groupInfo: {
    flex: 1,
    marginRight: 12,
  },
  groupLabel: {
    fontSize: SIZES.lg,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 8,
  },
  avatarRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  avatarOverlap: {
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  studentCount: {
    fontSize: SIZES.sm,
    fontWeight: '600',
    color: COLORS.textMedium,
    marginBottom: 4,
  },
  studentName: {
    fontSize: SIZES.sm,
    color: COLORS.textLight,
    lineHeight: 20,
  },
  selectBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: 10,
    paddingHorizontal: 16,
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
  continueBtn: {
    marginHorizontal: 16,
    marginTop: 8,
  },
});
