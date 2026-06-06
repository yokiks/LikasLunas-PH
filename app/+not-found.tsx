import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, shadow } from './styles/theme';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <MaterialCommunityIcons name="map-marker-question-outline" size={46} color={colors.primary} />
        <Text style={styles.title}>Page not found</Text>
        <Text style={styles.subtitle}>
          The screen you requested does not exist or has moved.
        </Text>
        <TouchableOpacity style={styles.button} onPress={() => router.replace('/(tabs)/index')} activeOpacity={0.85}>
          <Text style={styles.buttonText}>Go to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.large,
    backgroundColor: colors.background,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.large,
    alignItems: 'center',
    ...shadow,
  },
  title: {
    marginTop: spacing.normal,
    fontSize: 24,
    fontWeight: '900',
    color: colors.primary,
  },
  subtitle: {
    marginTop: spacing.small,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: colors.text,
  },
  button: {
    marginTop: spacing.large,
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});
