import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors, spacing, shadow } from '../styles/theme';
import { preparationTips } from '../data/preparationTips';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function PreparationGuideScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Preparation Guide</Text>
      <Text style={styles.subtitle}>Follow careful herb preparation for a safe and effective brew.</Text>
      {preparationTips.map((tip) => (
        <View key={tip.id} style={styles.card}>
          <View style={styles.iconBox}><MaterialCommunityIcons name="shape-oval-plus" size={24} color={colors.secondary} /></View>
          <View style={styles.content}>
            <Text style={styles.cardTitle}>{tip.title}</Text>
            <Text style={styles.cardDescription}>{tip.description}</Text>
          </View>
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
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.normal,
    marginHorizontal: spacing.normal,
    marginBottom: spacing.normal,
    ...shadow,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#F1F8E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.normal,
  },
  content: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
  },
  cardDescription: {
    marginTop: 8,
    color: colors.text,
    lineHeight: 22,
  },
});
