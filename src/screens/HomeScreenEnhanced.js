import React from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { colors, spacing, shadows, radius, responsive, typography } from '../styles/theme-enhanced';

/**
 * Enhanced HomeScreen with improved responsive design
 * Fixed alignment, spacing, and visual hierarchy
 */
export const HomeScreenEnhanced = ({ navigation, herbalData, featuredHerbs, cards }) => {
  const { width } = Dimensions.get('window');
  const gridCols = width > 600 ? 3 : 2;
  const gridItemWidth = (width - spacing.normal * 2 - (gridCols - 1) * spacing.md) / gridCols;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      {/* Hero Section */}
      <LinearGradient
        colors={[colors.primary[50], colors.earth[100]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <Text style={[styles.heroTitle, typography.heroTitle]}>LikasLunas PH</Text>
        <Text style={[styles.heroSubtitle, typography.body]}>
          Learn, choose, and prepare safe Filipino herbal remedies.
        </Text>

        {/* Stats Container - Improved Alignment */}
        <View style={styles.statsContainer}>
          <View style={styles.statRow}>
            <MaterialCommunityIcons name="leaf-maple" size={20} color={colors.primary[600]} />
            <Text style={[styles.statText, typography.body]}>10 DOH-approved herbs</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statRow}>
            <FontAwesome5 name="brain" size={18} color={colors.primary[600]} />
            <Text style={[styles.statText, typography.body]}>Smart symptom guidance</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Tip Card - Improved spacing */}
      <View style={styles.tipCard}>
        <View style={styles.tipIconContainer}>
          <MaterialCommunityIcons name="lightbulb-on" size={24} color={colors.status.warning} />
        </View>
        <View style={styles.tipContent}>
          <Text style={[styles.tipTitle, { fontWeight: '600' }]}>Daily Tip</Text>
          <Text style={[styles.tipText, typography.bodySecondary]}>
            Choose herbs responsibly and always respect local preparation wisdom.
          </Text>
        </View>
      </View>

      {/* Warning Banner - Improved prominence */}
      <View style={styles.warningBanner}>
        <View style={styles.warningIconContainer}>
          <MaterialCommunityIcons name="alert-circle" size={20} color={colors.status.danger} />
        </View>
        <Text style={[styles.warningText, typography.body]}>
          <Text style={{ fontWeight: '700' }}>Disclaimer: </Text>
          LikasLunas PH provides educational herbal references only and does not replace licensed medical consultation.
        </Text>
      </View>

      {/* Featured Herbs Section */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeaderRow}>
          <View>
            <Text style={[styles.sectionTitle, typography.sectionTitle]}>Featured Herbs</Text>
            <Text style={[styles.sectionSubtitle, typography.bodySecondary]}>
              Explore the most trusted botanical allies
            </Text>
          </View>
        </View>
      </View>

      {/* Featured Carousel - Responsive */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carouselContainer}
        scrollEventThrottle={16}
      >
        {featuredHerbs.map((herb, index) => (
          <View key={herb.id} style={[styles.carouselItem, { marginLeft: index === 0 ? spacing.normal : spacing.md }]}>
            <View style={styles.carouselImageContainer}>
              <LinearGradient
                colors={[colors.primary[600], colors.primary[700]]}
                style={styles.carouselImage}
              >
                <MaterialCommunityIcons name="leaf" size={40} color={colors.surface} />
              </LinearGradient>
            </View>
            <View style={styles.carouselContent}>
              <Text style={[styles.carouselTitle, typography.cardTitle]}>{herb.name}</Text>
              <Text style={[styles.carouselCategory, typography.caption]}>{herb.category}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Grid Navigation - Responsive */}
      <View style={styles.sectionContainer}>
        <Text style={[styles.sectionTitle, typography.sectionTitle]}>Quick Access</Text>
      </View>

      <View style={[styles.grid, { marginHorizontal: spacing.normal }]}>
        {cards.map((card, index) => (
          <View
            key={card.id}
            style={[
              styles.gridItem,
              {
                width: gridItemWidth,
                marginRight: (index + 1) % gridCols === 0 ? 0 : spacing.md,
                marginBottom: spacing.md,
              },
            ]}
          >
            <View style={styles.gridCard}>
              <View style={styles.gridIconContainer}>
                <Ionicons name={card.icon} size={32} color={colors.primary[600]} />
              </View>
              <Text style={[styles.gridLabel, typography.caption]} numberOfLines={2}>
                {card.title}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={{ height: spacing.xl }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    paddingBottom: spacing.xl,
  },

  // Hero Section
  hero: {
    marginHorizontal: spacing.normal,
    marginVertical: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...shadows.small,
  },
  heroTitle: {
    marginBottom: spacing.md,
  },
  heroSubtitle: {
    marginBottom: spacing.lg,
    lineHeight: 22,
  },

  // Stats Container
  statsContainer: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    ...shadows.soft,
  },
  statRow: {
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: '70%',
    backgroundColor: colors.divider,
    marginHorizontal: spacing.md,
  },
  statText: {
    marginHorizontal: spacing.sm,
  },

  // Tip Card
  tipCard: {
    marginHorizontal: spacing.normal,
    marginVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.status.warning + '10',
    borderLeftWidth: 4,
    borderLeftColor: colors.status.warning,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    ...shadows.soft,
  },
  tipIconContainer: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.status.warning + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  tipContent: {
    flex: 1,
    gap: spacing.xs,
  },
  tipTitle: {
    color: colors.status.warning,
    fontSize: responsive.fontSizeMd,
  },
  tipText: {
    lineHeight: 20,
  },

  // Warning Banner
  warningBanner: {
    marginHorizontal: spacing.normal,
    marginVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.status.danger + '10',
    borderLeftWidth: 4,
    borderLeftColor: colors.status.danger,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    ...shadows.soft,
  },
  warningIconContainer: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.status.danger + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  warningText: {
    flex: 1,
    lineHeight: 20,
    color: colors.status.danger,
  },

  // Section Container
  sectionContainer: {
    paddingHorizontal: spacing.normal,
    paddingVertical: spacing.lg,
  },
  sectionHeaderRow: {
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  sectionTitle: {
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    marginTop: spacing.xs,
  },

  // Carousel
  carouselContainer: {
    paddingVertical: spacing.md,
  },
  carouselItem: {
    marginRight: spacing.md,
    borderRadius: radius.lg,
    overflow: 'hidden',
    ...shadows.small,
  },
  carouselImageContainer: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  carouselImage: {
    width: 150,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carouselContent: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  carouselTitle: {
    marginBottom: spacing.xs,
  },
  carouselCategory: {
    marginTop: spacing.xs,
  },

  // Grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    marginBottom: spacing.md,
  },
  gridCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
    ...shadows.small,
  },
  gridIconContainer: {
    width: 50,
    height: 50,
    borderRadius: radius.md,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  gridLabel: {
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default HomeScreenEnhanced;
