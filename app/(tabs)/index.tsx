import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, StatusBar, RefreshControl, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { colors, spacing, shadow } from '../styles/theme';
import FeaturedHerbCarousel from '../components/FeaturedHerbCarousel';
import TipCard from '../components/TipCard';
import WarningBanner from '../components/WarningBanner';
import RefreshSplash from '../components/RefreshSplash';
import { CatalogHerb, getCatalogHerbs } from '../utils/herbCatalog';

const cards = [
  { id: 'library', title: 'Herbal Library', icon: 'leaf' },
  { id: 'symptom', title: 'Symptom Checker', icon: 'stethoscope' },
  { id: 'safety', title: 'Safety Alerts', icon: 'alert-circle' },
  { id: 'handling', title: 'Handling Guide', icon: 'hand-heart' },
  { id: 'preparation', title: 'Preparation Guide', icon: 'pot' },
  { id: 'education', title: 'Health Education', icon: 'book-open-page-variant' },
];

const dohCards = [
  { id: 'herbs', title: 'Explore Herbs', icon: 'leaf-circle-outline', route: '/herbs' },
  { id: 'symptom-search', title: 'Search by Symptom', icon: 'magnify', route: '/symptom-search' },
  { id: 'remedy-guide', title: 'Remedy Guide', icon: 'book-open-outline', route: '/remedy-guide' },
  { id: 'safety-disclaimer', title: 'Safety Reminder', icon: 'shield-alert-outline', route: '/safety-disclaimer' },
];

const routeMap: Record<(typeof cards)[number]['id'], string> = {
  library: '/(tabs)/library',
  symptom: '/(tabs)/symptom',
  safety: '/safety-alerts',
  handling: '/handling-guide',
  preparation: '/preparation-guide',
  education: '/health-education',
};

function shuffleArray<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = temp;
  }
  return copy;
}

export default function HomeScreen() {
  const router = useRouter();
  const [catalogHerbs, setCatalogHerbs] = useState<CatalogHerb[]>([]);
  const [featuredHerbs, setFeaturedHerbs] = useState<CatalogHerb[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showSplash, setShowSplash] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      getCatalogHerbs().then((herbs) => {
        setCatalogHerbs(herbs);
        setFeaturedHerbs(herbs.slice(0, 4));
      });
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    setShowSplash(true);
    setTimeout(() => {
      setFeaturedHerbs(shuffleArray(catalogHerbs).slice(0, 4));
      setRefreshing(false);
      setShowSplash(false);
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
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        <LinearGradient colors={['#E6F3E7', '#F8FBF2']} style={styles.hero}>
        <View style={styles.heroTitleRow}>
          <View>
            <Text style={styles.heroBadge}>WELCOME</Text>
            <Text style={styles.heroTitle}>LikasLunas PH</Text>
          </View>
          <MaterialCommunityIcons name="leaf-circle" size={42} color={colors.primary} />
        </View>
        <Text style={styles.heroSubtitle}>Explore verified Philippine herbal remedies and symptom-based guidance.</Text>

        <View style={styles.quickActionRow}>
          <TouchableOpacity style={[styles.actionCard, styles.actionCardLeft]} onPress={() => router.push('/(tabs)/library')} activeOpacity={0.85}>
            <MaterialCommunityIcons name="leaf" size={24} color={colors.primary} />
            <Text style={styles.actionLabel}>Herbal Library</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionCard, styles.actionCardRight]} onPress={() => router.push('/(tabs)/symptom')} activeOpacity={0.85}>
            <MaterialCommunityIcons name="stethoscope" size={24} color={colors.primary} />
            <Text style={styles.actionLabel}>Symptom Checker</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statRow}>
            <MaterialCommunityIcons name="leaf-maple" size={22} color={colors.primary} />
            <Text style={styles.statText}>10 DOH-approved herbs</Text>
          </View>
          <View style={styles.statRow}>
            <MaterialCommunityIcons name="brain" size={22} color={colors.primary} />
            <Text style={styles.statText}>Smart symptom guidance</Text>
          </View>
        </View>
      </LinearGradient>

      <TipCard title="Daily Tip: Stay hydrated and always check herb compatibility before use." />
      <WarningBanner message="LikasLunas PH provides educational herbal references only and does not replace licensed medical consultation." />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Herbs</Text>
        <Text style={styles.sectionSubtitle}>Explore the most trusted botanical allies</Text>
      </View>
      <View style={styles.carouselWrap}>
        <FeaturedHerbCarousel herbs={featuredHerbs} onSelect={(herb: { id: string }) => router.push(`/herb-detail?herbId=${herb.id}`)} />
      </View>

      <View style={styles.dohSection}>
        <View style={styles.dohHeader}>
          <MaterialCommunityIcons name="certificate" size={24} color={colors.primary} />
          <Text style={styles.dohTitle}>DOH Verified Herbal Remedies</Text>
        </View>
        <Text style={styles.dohSubtitle}>
          Featuring the ten medicinal plants recognized under the Philippine Department of Health Traditional Health Program.
        </Text>
        <Image source={require('../../src/images/doh.jpg')} style={styles.dohImage} />
        <View style={styles.dohGrid}>
          {dohCards.map((card) => (
            <TouchableOpacity
              key={card.id}
              style={styles.dohCard}
              onPress={() => router.push(card.route)}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name={card.icon as any} size={28} color={colors.primary} />
              <Text style={styles.dohCardLabel}>{card.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.grid}>
        {cards.map((card) => (
          <TouchableOpacity
            key={card.id}
            style={styles.gridItem}
            onPress={() => router.push(routeMap[card.id] ?? '/(tabs)/library')}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons name={card.icon as any} size={28} color={colors.primary} />
            <Text style={styles.gridLabel}>{card.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  </View>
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
    lineHeight: 24,
    fontSize: 16,
  },
  heroTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroBadge: {
    color: colors.secondary,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 10,
  },
  quickActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.large,
    marginBottom: spacing.normal,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    minHeight: 96,
    paddingVertical: spacing.normal,
    paddingHorizontal: spacing.normal,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  actionCardLeft: {
    marginRight: 6,
  },
  actionCardRight: {
    marginLeft: 6,
  },
  actionLabel: {
    marginTop: spacing.small,
    color: colors.text,
    fontWeight: '700',
    fontSize: 14,
    textAlign: 'center',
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
  carouselWrap: {
    marginBottom: spacing.large,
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
  dohSection: {
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    marginTop: spacing.large,
    backgroundColor: colors.subtle,
    borderRadius: 24,
    padding: spacing.normal,
    ...shadow,
  },
  dohHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.small,
  },
  dohTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
    marginLeft: spacing.small,
  },
  dohSubtitle: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: spacing.normal,
  },
  dohGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dohImage: {
    width: '100%',
    height: 140,
    borderRadius: 20,
    marginBottom: spacing.normal,
    resizeMode: 'cover',
  },
  dohCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: spacing.normal,
    marginBottom: spacing.normal,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  dohCardLabel: {
    marginTop: spacing.small,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    color: colors.text,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
