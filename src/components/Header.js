import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, shadow } from '../styles/theme';

export default function Header({ title, subtitle }) {
  return (
    <LinearGradient colors={[colors.primary, colors.secondary]} style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    padding: spacing.large,
    margin: spacing.normal,
    ...shadow,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  subtitle: {
    color: '#E8F5E9',
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
  },
});
