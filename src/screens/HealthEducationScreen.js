import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors, spacing, shadow } from '../styles/theme';
import { educationArticles } from '../data/educationArticles';
import { Entypo } from '@expo/vector-icons';

export default function HealthEducationScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Health Education</Text>
      <Text style={styles.subtitle}>Deepen your herbal understanding with curated Filipino health insights.</Text>
      {educationArticles.map((article) => (
        <View key={article.id} style={styles.card}>
          <View style={styles.titleRow}>
            <Entypo name="book" size={22} color={colors.secondary} />
            <Text style={styles.cardTitle}>{article.title}</Text>
          </View>
          <Text style={styles.cardDescription}>{article.description}</Text>
        </View>
      ))}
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.normal,
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    ...shadow,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTitle: {
    marginLeft: spacing.small,
    fontSize: 17,
    fontWeight: '800',
    color: colors.primary,
  },
  cardDescription: {
    marginTop: spacing.small,
    color: colors.text,
    lineHeight: 22,
  },
});
