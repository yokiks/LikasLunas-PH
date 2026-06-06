import React from 'react';
import { ScrollView, View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { colors, spacing, shadow } from './styles/theme';
import WarningBanner from './components/WarningBanner';
import { CatalogHerb, getCatalogHerbs } from './utils/herbCatalog';

export default function HerbDetailScreen() {
  const { herbId } = useLocalSearchParams();
  const router = useRouter();
  const [catalogHerbs, setCatalogHerbs] = React.useState<CatalogHerb[]>([]);

  useFocusEffect(
    React.useCallback(() => {
      getCatalogHerbs().then(setCatalogHerbs);
    }, [])
  );

  const herb = catalogHerbs.find((item) => item.id === herbId);

  if (!herb) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.sectionTitle}>Herb not found</Text>
        <Text style={styles.sectionText}>The herb you requested is unavailable or has been removed.</Text>
        <TouchableOpacity style={styles.notFoundButton} onPress={() => router.back()}>
          <Text style={styles.notFoundButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>&larr; Back</Text>
      </TouchableOpacity>

      <View style={styles.heroCard}>
        {herb.image ? <Image source={herb.image} style={styles.image} /> : <View style={styles.imagePlaceholder} />}
        <View style={styles.heroInfo}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>DOH Verified</Text>
          </View>
          <Text style={styles.name}>{herb.name}</Text>
          <Text style={styles.subtitle}>{herb.tagalogName} • {herb.englishName}</Text>
          <Text style={styles.subtitle}>{herb.scientificName}</Text>
          <View style={styles.tagRow}>
            {herb.symptomsTreated.map((symptom) => (
              <View key={symptom} style={styles.symptomTag}>
                <Text style={styles.symptomTagText}>{symptom}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.infoGrid}>
        <View style={styles.smallCard}>
          <Text style={styles.smallCardLabel}>Category</Text>
          <Text style={styles.smallCardValue}>{herb.category}</Text>
        </View>
        <View style={styles.smallCard}>
          <Text style={styles.smallCardLabel}>Popular Use</Text>
          <Text style={styles.smallCardValue}>{herb.medicinalUses[0]}</Text>
        </View>
      </View>

      <WarningBanner message={herb.warning} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About this Herb</Text>
        <Text style={styles.sectionText}>{herb.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preparation & Care</Text>
        <Text style={styles.sectionText}>{herb.preparationMethod}</Text>
        <Text style={styles.sectionText}>{herb.dosageGuide}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Medicinal Benefits</Text>
        {herb.medicinalUses.map((item) => <Text key={item} style={styles.bullet}>• {item}</Text>)}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Safety Notes</Text>
        {herb.precautions.map((item) => <Text key={item} style={styles.bullet}>• {item}</Text>)}
        <Text style={[styles.sectionText, styles.marginTop]}>Not recommended for: {herb.notRecommendedFor}</Text>
      </View>

      <View style={styles.sectionBottom}>
        <Text style={styles.sectionTitle}>Fun Fact</Text>
        <Text style={styles.sectionText}>{herb.funFact}</Text>
      </View>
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
  backButton: {
    marginTop: spacing.large,
    marginLeft: spacing.normal,
  },
  backText: {
    color: colors.primary,
    fontWeight: '700',
  },
  heroCard: {
    margin: spacing.normal,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    ...shadow,
  },
  image: {
    width: '100%',
    height: 260,
  },
  imagePlaceholder: {
    width: '100%',
    height: 260,
    backgroundColor: colors.subtle,
  },
  heroInfo: {
    padding: spacing.normal,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E8F5E9',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginBottom: spacing.small,
  },
  heroBadgeText: {
    color: colors.secondary,
    fontWeight: '800',
    fontSize: 12,
  },
  name: {
    fontSize: 30,
    fontWeight: '900',
    color: colors.primary,
  },
  subtitle: {
    color: colors.gray,
    marginTop: 6,
    fontSize: 14,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.normal,
  },
  symptomTag: {
    backgroundColor: '#F1F8E9',
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: spacing.small,
    marginBottom: spacing.small,
  },
  symptomTagText: {
    color: colors.secondary,
    fontWeight: '700',
    fontSize: 12,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: spacing.normal,
    marginTop: spacing.normal,
  },
  smallCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: spacing.normal,
    marginRight: spacing.normal / 2,
    ...shadow,
  },
  smallCardLabel: {
    color: colors.gray,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  smallCardValue: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  section: {
    marginTop: spacing.normal,
    marginHorizontal: spacing.normal,
    padding: spacing.normal,
    backgroundColor: colors.surface,
    borderRadius: 24,
    ...shadow,
  },
  sectionBottom: {
    marginTop: spacing.normal,
    marginHorizontal: spacing.normal,
    padding: spacing.normal,
    backgroundColor: colors.surface,
    borderRadius: 24,
    marginBottom: spacing.large,
    ...shadow,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 10,
  },
  sectionText: {
    color: colors.text,
    lineHeight: 22,
    fontSize: 15,
  },
  bullet: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 6,
  },
  marginTop: {
    marginTop: spacing.small,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.large,
    backgroundColor: colors.background,
  },
  notFoundButton: {
    marginTop: spacing.large,
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },
  notFoundButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
});
