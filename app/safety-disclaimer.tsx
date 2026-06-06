import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors, spacing, shadow } from './styles/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function SafetyDisclaimerScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.heroCard}>
        <Text style={styles.title}>Safety Disclaimer</Text>
        <Text style={styles.subtitle}>Important information about herbal medicine usage.</Text>
      </View>

      <View style={styles.mainDisclaimer}>
        <MaterialCommunityIcons name="shield-alert" size={48} color={colors.warning} />
        <Text style={styles.disclaimerTitle}>Herbal Medicine Disclaimer</Text>
        <Text style={styles.disclaimerText}>
          Herbal medicines are intended for supportive treatment of minor ailments only. They are not substitutes for professional medical care, prescription medications, or licensed healthcare services.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>When to Seek Medical Help</Text>
        <Text style={styles.sectionText}>• Symptoms persist beyond 3-5 days</Text>
        <Text style={styles.sectionText}>• Severe pain or discomfort</Text>
        <Text style={styles.sectionText}>• High fever or infection signs</Text>
        <Text style={styles.sectionText}>• Chronic or serious conditions</Text>
        <Text style={styles.sectionText}>• Pregnancy or breastfeeding</Text>
        <Text style={styles.sectionText}>• Children under 2 years old</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Safe Usage Guidelines</Text>
        <Text style={styles.sectionText}>• Follow recommended dosages only</Text>
        <Text style={styles.sectionText}>• Use clean preparation methods</Text>
        <Text style={styles.sectionText}>• Monitor for allergic reactions</Text>
        <Text style={styles.sectionText}>• Store preparations properly</Text>
        <Text style={styles.sectionText}>• Consult healthcare providers for interactions</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>DOH Recognition</Text>
        <Text style={styles.sectionText}>
          The ten medicinal plants featured in this app are recognized by the Philippine Department of Health Traditional Health Program for their traditional use in Filipino herbal medicine.
        </Text>
      </View>

      <View style={styles.contactCard}>
        <MaterialCommunityIcons name="phone" size={24} color={colors.primary} />
        <View style={styles.contactContent}>
          <Text style={styles.contactTitle}>Emergency Contacts</Text>
          <Text style={styles.contactText}>• Local Health Center: Call your barangay health station</Text>
          <Text style={styles.contactText}>• Emergency: 911 or local emergency number</Text>
          <Text style={styles.contactText}>• Poison Control: Contact nearest hospital</Text>
        </View>
      </View>

      <View style={styles.finalNote}>
        <MaterialCommunityIcons name="information" size={24} color={colors.secondary} />
        <Text style={styles.finalText}>
          This educational app promotes awareness of traditional Filipino herbal medicine. Always prioritize your health and consult qualified healthcare professionals for medical concerns.
        </Text>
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
  mainDisclaimer: {
    backgroundColor: '#FFF8E1',
    borderRadius: 24,
    padding: spacing.large,
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    alignItems: 'center',
    ...shadow,
  },
  disclaimerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.warning,
    marginTop: spacing.normal,
    marginBottom: spacing.small,
    textAlign: 'center',
  },
  disclaimerText: {
    color: colors.text,
    lineHeight: 22,
    fontSize: 15,
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.normal,
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    ...shadow,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 10,
  },
  sectionText: {
    color: colors.text,
    lineHeight: 22,
    fontSize: 14,
    marginBottom: 4,
  },
  contactCard: {
    flexDirection: 'row',
    backgroundColor: colors.subtle,
    borderRadius: 24,
    padding: spacing.normal,
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    ...shadow,
  },
  contactContent: {
    flex: 1,
    marginLeft: spacing.normal,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 6,
  },
  contactText: {
    color: colors.text,
    lineHeight: 20,
    fontSize: 14,
    marginBottom: 2,
  },
  finalNote: {
    flexDirection: 'row',
    backgroundColor: '#E8F5E9',
    borderRadius: 24,
    padding: spacing.normal,
    marginHorizontal: spacing.normal,
    marginBottom: spacing.large,
    ...shadow,
  },
  finalText: {
    flex: 1,
    marginLeft: spacing.normal,
    color: colors.text,
    lineHeight: 20,
    fontSize: 14,
  },
});

