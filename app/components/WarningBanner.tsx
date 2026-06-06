import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Card from './ui/Card';
import { colors, fontSizes, radius, spacing } from '../styles/theme';

type WarningBannerProps = {
  message: string;
};

export default function WarningBanner({ message }: WarningBannerProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.icon}>⚠️</Text>
        <Text style={styles.message}>{message}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.normal,
    backgroundColor: '#FFF4E5',
    borderColor: colors.warning,
    borderWidth: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: fontSizes.lg,
    marginRight: spacing.small,
  },
  message: {
    flex: 1,
    color: colors.text,
    fontSize: fontSizes.sm,
    lineHeight: 20,
  },
});

