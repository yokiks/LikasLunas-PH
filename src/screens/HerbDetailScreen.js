import React from 'react';
import { ScrollView, View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing, shadow } from '../styles/theme';
import { herbalData } from '../data/herbalData';
import WarningBanner from '../components/WarningBanner';

export default function HerbDetailScreen({ route, navigation }) {
  const herbId = route.params?.herbId;
  const herb = herbalData.find((item) => item.id === herbId) || herbalData[0];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>&larr; Back</Text>
      </TouchableOpacity>
      <View style={styles.heroCard}>
        <Image source={herb.image} style={styles.image} />
        <View style={styles.header}>
          <Text style={styles.name}>{herb.name}</Text>
          <Text style={styles.subtitle}>{herb.tagalogName} • {herb.englishName}</Text>
          <Text style={styles.subtitle}>{herb.scientificName}</Text>
        </View>
      </View>
      <WarningBanner message={herb.warning} />
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Herbal Profile</Text>
        <Text style={styles.sectionText}>{herb.description}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Traditional Use</Text>
        <Text style={styles.sectionText}>{herb.tradition}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Symptoms Treated</Text>
        <Text style={styles.sectionText}>{herb.symptomsTreated.join(', ')}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Medicinal Uses</Text>
        {herb.medicinalUses.map((item) => <Text key={item} style={styles.bullet}>• {item}</Text>)}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preparation Method</Text>
        <Text style={styles.sectionText}>{herb.preparationMethod}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Dosage Guide</Text>
        <Text style={styles.sectionText}>{herb.dosageGuide}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Precautions</Text>
        {herb.precautions.map((item) => <Text key={item} style={styles.bullet}>• {item}</Text>)}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Not Recommended For</Text>
        <Text style={styles.sectionText}>{herb.notRecommendedFor}</Text>
      </View>
      <View style={styles.sectionBottom}>
        <Text style={styles.sectionTitle}>Fun Fact</Text>
        <Text style={styles.sectionText}>{herb.funFact}</Text>
T      </View>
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
  image: {
    width: '100%',
    height: 260,
  },
  heroCard: {
    marginHorizontal: spacing.normal,
    borderRadius: 28,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    ...shadow,
  },
  header: {
    paddingHorizontal: spacing.normal,
    paddingTop: spacing.normal,
    paddingBottom: spacing.normal,
  },
  name: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.primary,
  },
  subtitle: {
    color: colors.gray,
    marginTop: 8,
    fontSize: 14,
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
  },
});
