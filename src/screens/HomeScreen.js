import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { colors, spacing, shadow } from '../styles/theme';
import { herbalData } from '../data/herbalData';
import FeaturedHerbCarousel from '../components/FeaturedHerbCarousel';
import TipCard from '../components/TipCard';
import WarningBanner from '../components/WarningBanner';

const cards = [
  { id: 'library', title: 'Herbal Library', icon: 'leaf' },
  { id: 'symptom', title: 'Symptom Checker', icon: 'stethoscope' },
  { id: 'safety', title: 'Safety Alerts', icon: 'alert-circle' },
  { id: 'handling', title: 'Handling Guide', icon: 'hand-heart' },
  { id: 'preparation', title: 'Preparation Guide', icon: 'pot' },
  { id: 'education', title: 'Health Education', icon: 'book-open-page-variant' },
];

export default function HomeScreen({ navigation }) {
  const featuredHerbs = herbalData.slice(0, 4);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <LinearGradient colors={['#E8F5E9', '#F5F5DC']} style={styles.hero}>
        <Text style={styles.heroTitle}>LikasLunas PH</Text>
        <Text style={styles.heroSubtitle}>Learn, choose, and prepare safe Filipino herbal remedies.</Text>
        <View style={styles.statCard}>
          <View style={styles.statRow}>
            <MaterialCommunityIcons name="leaf-maple" size={22} color={colors.primary} />
            <Text style={styles.statText}>10 DOH-approved herbs</Text>
          </View>
          <View style={styles.statRow}>
            <FontAwesome5 name="brain" size={22} color={colors.primary} />
            <Text style={styles.statText}>Smart symptom guidance</Text>
          </View>
        </View>
      </LinearGradient>

      <TipCard title="Daily Tip: Choose herbs responsibly and always respect local preparation wisdom." />
      <WarningBanner message="LikasLunas PH provides educational herbal references only and does not replace licensed medical consultation." />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Herbs</Text>
        <Text style={styles.sectionSubtitle}>Explore the most trusted botanical allies</Text>
      </View>
      <FeaturedHerbCarousel herbs={featuredHerbs} onSelect={(herb) => navigation.navigate('HerbDetail', { herbId: herb.id })} />

      <View style={styles.grid}>
        {cards.map((card) => (
          <TouchableOpacity
            key={card.id}
            style={styles.gridItem}
            onPress={() => {
              const routeMap = {
                library: 'Library',
                symptom: 'Symptom',
                safety: 'SafetyAlerts',
                handling: 'HandlingGuide',
                preparation: 'PreparationGuide',
                education: 'HealthEducation',
              };
              navigation.navigate(routeMap[card.id]);
            }}
            activeOpacity={0.8}
          >
            <Ionicons name={card.icon} size={28} color={colors.primary} />
            <Text style={styles.gridLabel}>{card.title}</Text>
          </TouchableOpacity>
        ))}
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
  hero: {
    margin: spacing.normal,
    borderRadius: 28,
    padding: spacing.large,
    ...shadow,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.primary,
  },
  heroSubtitle: {
    marginTop: 12,
    color: colors.text,
    lineHeight: 22,
  },
  statCard: {
    marginTop: spacing.large,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.normal,
    ...shadow,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  statText: {
    marginLeft: 10,
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  sectionHeader: {
    marginHorizontal: spacing.normal,
    marginTop: spacing.large,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primary,
  },
  sectionSubtitle: {
    marginTop: 6,
    color: colors.gray,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    margin: spacing.normal,
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: spacing.normal,
    marginBottom: spacing.normal,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  gridLabel: {
    marginTop: spacing.small,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.text,
  },
});
