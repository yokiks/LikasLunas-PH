import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Image, RefreshControl } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { colors, spacing, shadow } from './styles/theme';
import { generateSymptomRecommendations } from '../src/utils/symptomEngine';
import SymptomChip from './components/SymptomChip';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import RefreshSplash from './components/RefreshSplash';
import { CatalogHerb, getCatalogHerbs } from './utils/herbCatalog';

export default function SymptomSearchScreen() {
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

  const getRankColor = (rank: string) => {
    switch (rank) {
      case 'Highly Recommended': return colors.success;
      case 'Moderately Helpful': return colors.warning;
      default: return colors.gray;
    }
  };

  const searchBySymptoms = () => {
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

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        <Text style={styles.title}>Search by Symptom</Text>
      <Text style={styles.subtitle}>Select your symptoms to find recommended DOH-approved herbs.</Text>

      <View style={styles.searchSection}>
        <Text style={styles.sectionTitle}>Select Symptoms</Text>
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

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.searchButton]}
            onPress={searchBySymptoms}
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
          <Text style={styles.resultsTitle}>Recommended Herbs</Text>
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

      {selectedSymptoms.length > 0 && recommendations.length === 0 && (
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
    backgroundColor: colors.background,
  },
  contentContainer: {
    paddingBottom: spacing.xl,
  },
  title: {
    fontSize: 26,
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
  searchSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.normal,
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    ...shadow,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: spacing.normal,
  },
  symptomGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.normal,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    flex: 1,
    marginHorizontal: 4,
  },
  searchButton: {
    backgroundColor: colors.primary,
  },
  clearButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  clearButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  resultsSection: {
    marginHorizontal: spacing.normal,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: spacing.normal,
  },
  herbCard: {
    backgroundColor: '#FFFFFF',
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