import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Card from './ui/Card';
import { colors, fontSizes, radius, spacing } from '../styles/theme';

type TipCardProps = {
  title: string;
};

export default function TipCard({ title }: TipCardProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.hero}>
        <Text style={styles.icon}>🌿</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.normal,
    padding: spacing.large,
    backgroundColor: colors.subtle,
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: fontSizes.xl,
    marginRight: spacing.small,
  },
  title: {
    flex: 1,
    fontSize: fontSizes.md,
    color: colors.text,
    fontWeight: '700',
  },
});

