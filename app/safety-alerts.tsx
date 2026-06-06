import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { colors, spacing, shadow } from './styles/theme';

const alerts = [
  {
    id: 'a1',
    title: 'Overdose Risk',
    description: 'Taking too much herbal decoction can cause digestive discomfort and reduce safety. Always use recommended amounts.',
    icon: <MaterialIcons name="warning" size={24} color="#B71C1C" />,
  },
  {
    id: 'a2',
    title: 'Allergy Risk',
    description: 'Some plants may cause skin irritation or allergic reaction. Perform a patch test and stop use if symptoms appear.',
    icon: <FontAwesome5 name="allergies" size={24} color="#FF6F00" />,
  },
  {
    id: 'a3',
    title: 'Improper Preparation',
    description: 'Using metal utensils or boiling too aggressively can damage active compounds. Follow safe preparation steps.',
    icon: <MaterialIcons name="kitchen" size={24} color="#EF6C00" />,
  },
  {
    id: 'a4',
    title: 'Persistent Symptom Warning',
    description: 'If symptoms last more than a few days or worsen, seek licensed medical care immediately.',
    icon: <MaterialIcons name="local-hospital" size={24} color="#1E88E5" />,
  },
];

export default function SafetyAlertsScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.heroCard}>
        <Text style={styles.title}>Safety Alerts</Text>
        <Text style={styles.subtitle}>Know the most important cautions when using herbal remedies.</Text>
        <Text style={styles.heroText}>These alerts help you use traditional plants safely in everyday life.</Text>
      </View>
      {alerts.map((alert) => (
        <View key={alert.id} style={styles.card}>
          <View style={styles.iconBox}>{alert.icon}</View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{alert.title}</Text>
            <Text style={styles.cardDescription}>{alert.description}</Text>
          </View>
        </View>
      ))}
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>Disclaimer</Text>
        <Text style={styles.footerText}>This app is an educational support tool only and does not replace licensed medical consultation.</Text>
      </View>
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
    marginBottom: spacing.small,
  },
  heroCard: {
    margin: spacing.normal,
    marginBottom: spacing.large,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: spacing.large,
    ...shadow,
  },
  heroText: {
    marginTop: spacing.normal,
    color: colors.text,
    lineHeight: 22,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.normal,
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    ...shadow,
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: '#F1F8E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.normal,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.primary,
  },
  cardDescription: {
    marginTop: 8,
    color: colors.gray,
    lineHeight: 22,
  },
  footer: {
    marginHorizontal: spacing.normal,
    marginTop: spacing.large,
    padding: spacing.normal,
    borderRadius: 24,
    backgroundColor: '#F5F5DC',
    ...shadow,
  },
  footerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.primary,
  },
  footerText: {
    marginTop: 8,
    color: colors.text,
    lineHeight: 22,
  },
});

