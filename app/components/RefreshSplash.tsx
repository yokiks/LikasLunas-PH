import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, spacing } from '../styles/theme';

export default function RefreshSplash({ visible }: { visible: boolean }) {
  if (!visible) return null;

  return (
    <View style={styles.overlay} pointerEvents="none">
      <View style={styles.card}>
        <Text style={styles.leaf}>🌿</Text>
        <Text style={styles.title}>LikasLunas</Text>
        <Text style={styles.subtitle}>Refreshing herbal wisdom…</Text>
        <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(27, 94, 32, 0.20)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  card: {
    width: '78%',
    padding: spacing.large,
    borderRadius: 28,
    backgroundColor: colors.surface,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 24 },
    shadowOpacity: 0.12,
    shadowRadius: 30,
    elevation: 14,
  },
  leaf: {
    fontSize: 48,
    marginBottom: spacing.small,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
  },
  subtitle: {
    marginTop: 12,
    color: colors.gray,
    textAlign: 'center',
    lineHeight: 20,
  },
  loader: {
    marginTop: spacing.large,
  },
});
