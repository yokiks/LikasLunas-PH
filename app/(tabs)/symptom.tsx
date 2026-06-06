import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image, RefreshControl, useWindowDimensions } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { colors, spacing, shadow } from '../styles/theme';
import { generateSymptomRecommendations } from '../../src/utils/symptomEngine';
import SymptomChip from '../components/SymptomChip';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import RefreshSplash from '../components/RefreshSplash';
import { CatalogHerb, getCatalogHerbs } from '../utils/herbCatalog';

export default function SymptomCheckerScreen() {
  const { width } = useWindowDimensions();
  const compactButtons = width < 390;
  const [catalogHerbs, setCatalogHerbs] = useState<CatalogHerb[]>([]);
  const availableSymptoms = useMemo(
    () => Array.from(new Set(catalogHerbs.flatMap((herb) => Object.keys(herb.symptomScores).map((symptom) => symptom.toLowerCase())))).sort(),
    [catalogHerbs]
  );
  const router = useRouter();
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showSplash, setShowSplash] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      getCatalogHerbs().then(setCatalogHerbs);
    }, [])
  );

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((item) => item !== symptom)
        : [...prev, symptom]
    );
  };

  const findHerbalRecommendations = () => {
    const recommendedHerbs = generateSymptomRecommendations(selectedSymptoms, catalogHerbs);
    setRecommendations(recommendedHerbs);
  };

  const clearSearch = () => {
    setSelectedSymptoms([]);
    setRecommendations([]);
  };

  const onRefresh = () => {
    setRefreshing(true);
    setShowSplash(true);
    setTimeout(() => {
      getCatalogHerbs().then(setCatalogHerbs);
      setRefreshing(false);
      setShowSplash(false);
      clearSearch();
    }, 1100);
  };

  const getRankColor = (rank: string) => {
    switch (rank) {
      case 'Highly Recommended': return '#4CAF50';
      case 'Moderately Helpful': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        <View style={styles.header}>
        <MaterialCommunityIcons name="stethoscope" size={32} color={colors.primary} />
        <Text style={styles.title}>Symptom Checker</Text>
        <Text style={styles.subtitle}>Select your symptoms to find DOH-approved herbal recommendations.</Text>
      </View>

      <View style={styles.searchSection}>
        <Text style={styles.sectionTitle}>Select Your Symptoms</Text>
        <View style={styles.symptomGrid}>
          {availableSymptoms.map((symptom) => (
            <SymptomChip
              key={symptom}
              label={symptom}
              active={selectedSymptoms.includes(symptom)}
              onPress={() => toggleSymptom(symptom)}
            />
          ))}
        </View>

        <View style={[styles.buttonRow, compactButtons && styles.buttonRowCompact]}>
          <TouchableOpacity
            style={[
              styles.button,
              styles.searchButton,
              selectedSymptoms.length === 0 && styles.disabledButton
            ]}
            onPress={findHerbalRecommendations}
            disabled={selectedSymptoms.length === 0}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name="magnify" size={20} color="#FFFFFF" />
            <Text style={styles.buttonText}>Find Herbs</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.clearButton]}
            onPress={clearSearch}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name="refresh" size={20} color={colors.primary} />
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        </View>
      </View>

      {recommendations.length > 0 && (
        <View style={styles.resultsSection}>
          <Text style={styles.resultsTitle}>Herbal Recommendations</Text>
          {recommendations.map((herb) => (
            <TouchableOpacity
              key={herb.id}
              style={styles.herbCard}
              onPress={() => router.push(`/herb-detail?herbId=${herb.id}`)}
              activeOpacity={0.8}
            >
              <View style={styles.cardHeader}>
                <Image source={herb.image} style={styles.herbImage} />
                <View style={styles.cardContent}>
                  <Text style={styles.herbName}>{herb.name}</Text>
                  <Text style={styles.herbScientific}>{herb.scientificName}</Text>
                  <View style={[styles.rankBadge, { backgroundColor: getRankColor(herb.rank) }]}>
                    <Text style={styles.rankText}>{herb.rank}</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.reasons}>{herb.reasons}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {recommendations.length === 0 && selectedSymptoms.length > 0 && (
        <View style={styles.noResults}>
          <MaterialCommunityIcons name="leaf-off" size={48} color={colors.gray} />
          <Text style={styles.noResultsText}>No herbal recommendations found for the selected symptoms.</Text>
          <Text style={styles.noResultsSubtext}>Try selecting different symptoms or consult a healthcare professional.</Text>
        </View>
      )}
      </ScrollView>
      <RefreshSplash visible={showSplash} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    padding: spacing.normal,
    paddingBottom: spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.large,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
    marginTop: spacing.normal,
    marginBottom: spacing.small,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text,
    textAlign: 'center',
    lineHeight: 22,
  },
  searchSection: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: spacing.large,
    ...shadow,
    marginBottom: spacing.large,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: spacing.normal,
  },
  symptomGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.small,
    marginBottom: spacing.large,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.normal,
  },
  buttonRowCompact: {
    flexDirection: 'column',
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.normal,
    paddingHorizontal: spacing.large,
    borderRadius: 20,
    gap: spacing.small,
  },
  searchButton: {
    backgroundColor: colors.primary,
  },
  disabledButton: {
    backgroundColor: colors.gray,
  },
  clearButton: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  clearButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  resultsSection: {
    marginTop: spacing.normal,
  },
  resultsTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: spacing.normal,
  },
  herbCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.large,
    marginBottom: spacing.normal,
    ...shadow,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: spacing.normal,
  },
  herbImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: spacing.normal,
  },
  cardContent: {
    flex: 1,
  },
  herbName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 2,
  },
  herbScientific: {
    fontSize: 14,
    color: colors.gray,
    fontStyle: 'italic',
    marginBottom: spacing.small,
  },
  rankBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.small,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rankText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  reasons: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
    marginBottom: spacing.normal,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: 14,
    color: colors.gray,
    fontWeight: '500',
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
    textAlign: 'center',
    marginTop: spacing.normal,
    marginBottom: spacing.small,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
    lineHeight: 20,
  },
});