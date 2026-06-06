import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors, spacing, shadow } from './styles/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const remedyGuides = [
  {
    id: 'harvesting',
    title: 'Proper Harvesting',
    icon: 'scissors-cutting',
    description: 'Harvest leaves and stems during early morning when essential oils are most concentrated. Use clean, sharp tools and avoid harvesting during rainy weather.',
  },
  {
    id: 'drying',
    title: 'Proper Drying',
    icon: 'weather-sunny',
    description: 'Dry herbs in a well-ventilated, shaded area away from direct sunlight. Spread leaves thinly on clean surfaces and turn regularly for even drying.',
  },
  {
    id: 'storage',
    title: 'Storage Tips',
    icon: 'package-variant',
    description: 'Store dried herbs in airtight containers away from light, heat, and moisture. Label with harvest date and use within 6-12 months for best potency.',
  },
  {
    id: 'cleaning',
    title: 'Cleaning & Preparation',
    icon: 'washing-machine',
    description: 'Rinse fresh herbs gently with clean water. Remove damaged or discolored parts. Use stainless steel or glass containers for preparation.',
  },
  {
    id: 'boiling',
    title: 'Boiling Techniques',
    icon: 'pot',
    description: 'Use clean water and bring to a gentle boil. Simmer rather than rapid boil to preserve active compounds. Typical ratio is 1 cup herbs to 4 cups water.',
  },
  {
    id: 'straining',
    title: 'Straining & Cooling',
    icon: 'filter',
    description: 'Strain decoctions through clean cheesecloth or fine mesh. Allow to cool naturally before refrigerating. Use within 24-48 hours.',
  },
];

export default function RemedyGuideScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.heroCard}>
        <Text style={styles.title}>Remedy Preparation Guide</Text>
        <Text style={styles.subtitle}>Learn proper techniques for handling and preparing medicinal plants safely.</Text>
      </View>

      <View style={styles.introCard}>
        <MaterialCommunityIcons name="school" size={24} color={colors.secondary} />
        <Text style={styles.introText}>
          Proper preparation ensures safety and effectiveness of herbal remedies. Follow these traditional Filipino methods.
        </Text>
      </View>

      {remedyGuides.map((guide) => (
        <View key={guide.id} style={styles.guideCard}>
          <View style={styles.iconBox}>
            <MaterialCommunityIcons name={guide.icon as any} size={24} color={colors.secondary} />
          </View>
          <View style={styles.guideContent}>
            <Text style={styles.guideTitle}>{guide.title}</Text>
            <Text style={styles.guideDescription}>{guide.description}</Text>
          </View>
        </View>
      ))}

      <View style={styles.disclaimerCard}>
        <MaterialCommunityIcons name="alert-circle-outline" size={24} color={colors.warning} />
        <View style={styles.disclaimerContent}>
          <Text style={styles.disclaimerTitle}>Important Note</Text>
          <Text style={styles.disclaimerText}>
            These are general guidelines. Always consult local herbal experts or healthcare professionals for specific plant preparation methods.
          </Text>
        </View>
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
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.primary,
    marginTop: spacing.large,
    marginHorizontal: spacing.normal,
  },
  subtitle: {
    marginTop: 8,
    marginHorizontal: 0,
    color: colors.gray,
    fontSize: 15,
    marginBottom: spacing.normal,
  },
  heroCard: {
    margin: spacing.normal,
    marginBottom: spacing.small,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: spacing.large,
    ...shadow,
  },
  introCard: {
    flexDirection: 'row',
    backgroundColor: colors.subtle,
    borderRadius: 24,
    padding: spacing.normal,
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    ...shadow,
  },
  introText: {
    flex: 1,
    marginLeft: spacing.normal,
    color: colors.text,
    lineHeight: 22,
    fontSize: 14,
  },
  guideCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.normal,
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    ...shadow,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.normal,
  },
  guideContent: {
    flex: 1,
  },
  guideTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 6,
  },
  guideDescription: {
    color: colors.text,
    lineHeight: 20,
    fontSize: 14,
  },
  disclaimerCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF8E1',
    borderRadius: 24,
    padding: spacing.normal,
    marginHorizontal: spacing.normal,
    marginBottom: spacing.large,
    ...shadow,
  },
  disclaimerContent: {
    flex: 1,
    marginLeft: spacing.normal,
  },
  disclaimerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.warning,
    marginBottom: 6,
  },
  disclaimerText: {
    color: colors.text,
    lineHeight: 20,
    fontSize: 14,
  },
});

