import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors, spacing, shadow } from './styles/theme';
import { educationArticles } from './data/educationArticles';
import { Entypo } from '@expo/vector-icons';

export default function HealthEducationScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.heroCard}>
        <Text style={styles.title}>Health Education</Text>
        <Text style={styles.subtitle}>Deepen your herbal understanding with curated Filipino health insights.</Text>
      </View>
      <View style={styles.listContainer}>
        {educationArticles.map((article) => (
          <View key={article.id} style={styles.card}>
            <View style={styles.titleRow}>
              <View style={styles.badge}>
                <Entypo name="book" size={18} color={colors.primary} />
              </View>
              <Text style={styles.cardTitle}>{article.title}</Text>
            </View>
            <Text style={styles.cardDescription}>{article.description}</Text>
          </View>
        ))}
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
  heroCard: {
    margin: spacing.normal,
    marginBottom: spacing.small,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: spacing.large,
    ...shadow,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.primary,
  },
  subtitle: {
    marginTop: 10,
    color: colors.gray,
    lineHeight: 24,
    fontSize: 15,
  },
  listContainer: {
    paddingHorizontal: spacing.normal,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.normal,
    marginBottom: spacing.normal,
    ...shadow,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.small,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    marginLeft: spacing.small,
    fontSize: 17,
    fontWeight: '800',
    color: colors.primary,
    flex: 1,
  },
  cardDescription: {
    color: colors.text,
    lineHeight: 22,
    fontSize: 15,
  },
});

