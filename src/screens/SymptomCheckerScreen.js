import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, shadow } from '../styles/theme';
import SymptomChip from '../components/SymptomChip';
import WarningBanner from '../components/WarningBanner';
import { generateSymptomRecommendations } from '../utils/symptomEngine';
import { herbalData } from '../data/herbalData';

const symptomList = [
  'cough',
  'asthma',
  'skin fungal infection',
  'diabetes',
  'high blood pressure',
  'wounds',
  'intestinal worms',
  'urinary stones',
  'stomachache',
  'arthritis',
  'body pain',
  'headache',
];

export default function SymptomCheckerScreen() {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((item) => item !== symptom)
        : [...prev, symptom]
    );
  };

  const generateRecommendations = () => {
    setRecommendations(generateSymptomRecommendations(selectedSymptoms, herbalData));
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Symptom Checker</Text>
      <Text style={styles.subtitle}>Select symptoms to receive intelligent herbal recommendations.</Text>
      <WarningBanner message="Consult a license medical professional for serious or persistent symptoms." />

      <View style={styles.chipGrid}>
        {symptomList.map((symptom) => (
          <SymptomChip
            key={symptom}
            label={symptom}
            active={selectedSymptoms.includes(symptom)}
            onPress={() => toggleSymptom(symptom)}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={generateRecommendations} activeOpacity={0.87}>
        <Text style={styles.buttonText}>Generate Recommendation</Text>
      </TouchableOpacity>

      {selectedSymptoms.length > 0 && recommendations.length === 0 && (
        <Text style={styles.noMatchText}>No strong herbal recommendation was found for these symptoms. Try selecting a narrower set of symptoms or consult a healthcare provider.</Text>
      )}

      {recommendations.length > 0 && (
        <View style={styles.resultCard}>
          <Text style={styles.resultHeader}>Recommended Herbs</Text>
          {recommendations.map((herb) => (
            <View key={herb.id} style={styles.recommendRow}>
              <View style={styles.leftBadge}>
                <Text style={styles.badgeText}>{herb.rank}</Text>
              </View>
              <View style={styles.herbInfo}>
                <Text style={styles.herbName}>{herb.name}</Text>
                <Text style={styles.herbCategory}>{herb.tagalogName} • {herb.category}</Text>
                <Text style={styles.herbReason}>{herb.reasons}</Text>
                <Text style={styles.herbMatch}>Matching symptoms: {herb.matchedSymptoms.join(', ')}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  contentContainer: {
    paddingBottom: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.primary,
    marginTop: spacing.large,
    marginHorizontal: spacing.normal,
  },
  subtitle: {
    marginTop: 8,
    marginHorizontal: spacing.normal,
    color: colors.gray,
    fontSize: 15,
    marginBottom: spacing.normal,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: spacing.normal,
  },
  button: {
    marginHorizontal: spacing.normal,
    marginTop: spacing.normal,
    backgroundColor: colors.primary,
    borderRadius: 22,
    paddingVertical: 16,
    alignItems: 'center',
    ...shadow,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  resultCard: {
    marginHorizontal: spacing.normal,
    marginTop: spacing.normal,
    padding: spacing.normal,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    ...shadow,
  },
  resultHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: spacing.small,
  },
  recommendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.normal,
  },
  leftBadge: {
    width: 100,
    borderRadius: 16,
    backgroundColor: colors.subtle,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.normal,
  },
  badgeText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  herbInfo: {
    flex: 1,
  },
  herbName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
  },
  herbCategory: {
    color: colors.gray,
    fontSize: 13,
    marginTop: 4,
  },
  herbReason: {
    marginTop: 8,
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
  herbMatch: {
    marginTop: 6,
    color: colors.secondary,
    fontSize: 13,
    fontWeight: '700',
  },
  noMatchText: {
    marginHorizontal: spacing.normal,
    marginTop: spacing.normal,
    color: colors.danger,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
});
