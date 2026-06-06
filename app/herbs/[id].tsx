import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors, spacing, shadow } from '../styles/theme';
import { herbalMedicines } from '../data/herbalMedicines';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function HerbDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const herb = herbalMedicines.find((h) => h.id === id);

  if (!herb) {
    return (
      <View style={styles.screen}>
        <Text style={styles.errorText}>Herb not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>&larr; Back</Text>
      </TouchableOpacity>

      <View style={styles.heroCard}>
        <View style={styles.imagePlaceholder}>
          <MaterialCommunityIcons name="leaf" size={60} color={colors.secondary} />
        </View>
        <View style={styles.header}>
          <Text style={styles.name}>{herb.localName}</Text>
          <Text style={styles.subtitle}>{herb.scientificName}</Text>
          <Text style={styles.subtitle}>{herb.englishName}</Text>
          <View style={styles.dohBadge}>
            <MaterialCommunityIcons name="certificate" size={16} color="#FFFFFF" />
            <Text style={styles.dohText}>DOH Approved</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Plant Description</Text>
        <Text style={styles.sectionText}>{herb.plantDescription}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Primary Use</Text>
        <Text style={styles.sectionText}>{herb.primaryUse}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Treats</Text>
        <Text style={styles.sectionText}>{herb.treats.join(', ')}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preparation Method</Text>
        <Text style={styles.sectionText}>{herb.preparationMethod}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Usage Procedure</Text>
        <Text style={styles.sectionText}>{herb.usageProcedure}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Availability</Text>
        <Text style={styles.sectionText}>{herb.availability}</Text>
      </View>

      <View style={styles.warningSection}>
        <MaterialCommunityIcons name="alert-circle" size={24} color={colors.warning} />
        <View style={styles.warningContent}>
          <Text style={styles.warningTitle}>Safety Warning</Text>
          <Text style={styles.warningText}>{herb.safetyWarning}</Text>
        </View>
      </View>

      <View style={styles.quickTipSection}>
        <MaterialCommunityIcons name="lightbulb-on" size={24} color={colors.secondary} />
        <View style={styles.quickTipContent}>
          <Text style={styles.quickTipTitle}>Quick Tip</Text>
          <Text style={styles.quickTipText}>{herb.quickTip}</Text>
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
  errorText: {
    textAlign: 'center',
    marginTop: 100,
    fontSize: 18,
    color: colors.gray,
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
    marginHorizontal: spacing.normal,
    borderRadius: 28,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    ...shadow,
    marginBottom: spacing.normal,
  },
  imagePlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: colors.subtle,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: spacing.normal,
    alignItems: 'center',
  },
  name: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.gray,
    marginTop: 4,
    fontSize: 14,
    textAlign: 'center',
  },
  dohBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.normal,
    paddingVertical: spacing.small,
    borderRadius: 16,
    marginTop: spacing.small,
  },
  dohText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: spacing.small,
  },
  section: {
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    padding: spacing.normal,
    backgroundColor: colors.surface,
    borderRadius: 24,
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
  warningSection: {
    flexDirection: 'row',
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    padding: spacing.normal,
    backgroundColor: '#FFF8E1',
    borderRadius: 24,
    ...shadow,
  },
  warningContent: {
    flex: 1,
    marginLeft: spacing.normal,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.warning,
    marginBottom: 6,
  },
  warningText: {
    color: colors.text,
    lineHeight: 20,
    fontSize: 14,
  },
  quickTipSection: {
    flexDirection: 'row',
    marginHorizontal: spacing.normal,
    marginBottom: spacing.large,
    padding: spacing.normal,
    backgroundColor: colors.subtle,
    borderRadius: 24,
    ...shadow,
  },
  quickTipContent: {
    flex: 1,
    marginLeft: spacing.normal,
  },
  quickTipTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.secondary,
    marginBottom: 6,
  },
  quickTipText: {
    color: colors.text,
    lineHeight: 20,
    fontSize: 14,
  },
});