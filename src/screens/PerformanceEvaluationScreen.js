import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW, SIZES } from '../constants/theme';
import StudentAvatar from '../components/StudentAvatar';
import StarRating from '../components/StarRating';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { SCANNED_STUDENT } from '../data/mockData';

const DEFAULT_CRITERIA = [
  { id: 'participation', label: 'Participation', bold: true, defaultRating: 4 },
  { id: 'communication', label: 'Communication', bold: true, defaultRating: 4 },
  { id: 'ideas', label: 'Expressed ideas clearly', bold: false, defaultRating: 4 },
  { id: 'criticalThinking', label: 'Critical Thinking', bold: true, defaultRating: 5 },
];

export default function PerformanceEvaluationScreen({ navigation, route }) {
  const student = route.params?.student || SCANNED_STUDENT;
  const sessionDate = '10 Feb 2026';
  const sessionTopic = 'Communication Skills';

  const [ratings, setRatings] = useState(
    DEFAULT_CRITERIA.reduce((acc, c) => ({ ...acc, [c.id]: c.defaultRating }), {})
  );
  const [feedback, setFeedback] = useState(
    `Well done, ${student.name.split(' ')[0]}! You actively participated and communicated your ideas clearly. Keep up the good work!`
  );

  const handleRate = (criteriaId, value) => {
    setRatings((prev) => ({ ...prev, [criteriaId]: value }));
  };

  const handleDone = () => {
    navigation.navigate('PerformanceDetail', { student, ratings, feedback });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScreenHeader
        title="Performance Evaluation"
        showBack
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Student Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <StudentAvatar name={student.name} size={64} />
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
              <StarRating rating={4} size={18} readonly />
            </View>
          </View>

          <View style={styles.sessionInfo}>
            <Text style={styles.sessionTopic}>GD Performance: {sessionTopic}</Text>
            <View style={styles.sessionDateRow}>
              <View style={styles.sessionIconBox}>
                <MaterialIcons name="event-note" size={16} color={COLORS.primaryLight} />
              </View>
              <Text style={styles.sessionDate}>{sessionDate}</Text>
            </View>
          </View>
          <View style={styles.reportIllustration}>
            <MaterialIcons name="bar-chart" size={32} color={COLORS.primaryLight} />
          </View>
        </View>

        {/* Criteria Ratings Card */}
        <View style={styles.ratingsCard}>
          {DEFAULT_CRITERIA.map((criterion) => (
            <View key={criterion.id} style={styles.criterionRow}>
              <Text style={[styles.criterionLabel, criterion.bold && styles.criterionBold]}>
                {criterion.label}
              </Text>
              <StarRating
                rating={ratings[criterion.id]}
                size={26}
                onRate={(val) => handleRate(criterion.id, val)}
              />
            </View>
          ))}
        </View>

        {/* Feedback Card */}
        <View style={styles.feedbackCard}>
          <View style={styles.feedbackHeader}>
            <View style={styles.feedbackIconBox}>
              <MaterialIcons name="chat-bubble" size={18} color={COLORS.white} />
            </View>
            <Text style={styles.feedbackTitle}>Feedback:</Text>
          </View>
          <TextInput
            style={styles.feedbackInput}
            value={feedback}
            onChangeText={setFeedback}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            placeholder="Add feedback here..."
            placeholderTextColor={COLORS.textSubtle}
          />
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
  scroll: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  profileCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: 16,
    marginBottom: 12,
    position: 'relative',
    overflow: 'hidden',
    ...SHADOW.md,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },
  profileName: {
    fontSize: SIZES.xl,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  infoText: {
    fontSize: SIZES.sm,
    color: COLORS.textMedium,
    marginLeft: 4,
  },
  sessionInfo: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
  },
  sessionTopic: {
    fontSize: SIZES.sm,
    color: COLORS.textMedium,
    fontWeight: '600',
    marginBottom: 6,
  },
  sessionDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  sessionDate: {
    fontSize: SIZES.base,
    fontWeight: '600',
    color: COLORS.textDark,
  },
  reportIllustration: {
    position: 'absolute',
    bottom: 14,
    right: 16,
    opacity: 0.4,
  },
  ratingsCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: 16,
    marginBottom: 12,
    ...SHADOW.sm,
  },
  criterionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  criterionLabel: {
    fontSize: SIZES.base,
    color: COLORS.textDark,
    flex: 1,
    marginRight: 8,
  },
  criterionBold: {
    fontWeight: '700',
  },
  feedbackCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    padding: 16,
    marginBottom: 16,
    ...SHADOW.sm,
  },
  feedbackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  feedbackIconBox: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  feedbackTitle: {
    fontSize: SIZES.base,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  feedbackInput: {
    fontSize: SIZES.base,
    color: COLORS.textDark,
    lineHeight: 22,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  doneBtn: {
    marginTop: 4,
  },
});
