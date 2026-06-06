import React from 'react';
import { ScrollView, View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, shadow } from '../styles/theme';

export default function AboutScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>About LikasLunas PH</Text>
      <Text style={styles.subtitle}>A Filipino herbal wellness companion for informed and responsible self-care.</Text>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Purpose</Text>
        <Text style={styles.sectionText}>LikasLunas PH is created to help Filipinos explore the 10 DOH-approved medicinal plants through accessible education, symptom guidance, and hands-on preparation tips.</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>DOH Basis</Text>
        <Text style={styles.sectionText}>This app is grounded in the Department of Health-approved herbal list and Filipino traditional medicine principles, designed for safe offline learning.</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Verified References</Text>
        <Text style={styles.sectionText}>Herbal recommendations are based on DOH-approved medicinal plants and trusted Philippine herbal wellness sources.</Text>
        <Text style={styles.sectionText}>This includes the DOH-approved herbal list published at:</Text>
        <Text style={styles.link} onPress={() => Linking.openURL('https://www.philippineherbalmedicine.org/doh_herbs.htm')}>
          https://www.philippineherbalmedicine.org/doh_herbs.htm
        </Text>
        <Text style={styles.link} onPress={() => Linking.openURL('https://doh.gov.ph')}>
          https://doh.gov.ph
        </Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>SDG Support</Text>
        <Text style={styles.sectionText}>LikasLunas PH supports Sustainable Development Goals 3, 4, 10, and 11 by promoting good health, quality education, inclusive access, and community wellness.</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accessibility</Text>
        <Text style={styles.sectionText}>No login or online dependency is required, making the app accessible as a local herbal reference for families and community members.</Text>
      </View>
      <View style={styles.sectionBottom}>
        <Text style={styles.sectionTitle}>Disclaimer</Text>
        <Text style={styles.sectionText}>This app provides educational herbal references only and does not replace licensed medical consultation. Consult a professional for diagnosis and serious conditions.</Text>
      </View>

      <TouchableOpacity style={styles.adminButton} onPress={() => router.push('/admin/login')}>
        <Text style={styles.adminButtonText}>Admin Login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  container: {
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
    marginTop: 10,
    marginHorizontal: spacing.normal,
    color: colors.gray,
    lineHeight: 22,
    fontSize: 15,
    marginBottom: spacing.large,
  },
  section: {
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    padding: spacing.normal,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    ...shadow,
  },
  sectionBottom: {
    marginHorizontal: spacing.normal,
    marginBottom: spacing.large,
    padding: spacing.normal,
    backgroundColor: '#FFF8E1',
    borderRadius: 24,
    ...shadow,
  },
  adminButton: {
    marginHorizontal: spacing.normal,
    marginBottom: spacing.large,
    paddingVertical: spacing.medium,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adminButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 6,
  },
  sectionText: {
    color: colors.text,
    lineHeight: 22,
  },
  link: {
    color: colors.primary,
    lineHeight: 22,
    marginTop: 8,
    textDecorationLine: 'underline',
  },
});

