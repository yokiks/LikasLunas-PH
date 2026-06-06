import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing } from '../styles/theme';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const navigation = useNavigation();
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();
    const timer = setTimeout(() => navigation.replace('Main'), 2200);
    return () => clearTimeout(timer);
  }, [fade, navigation]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoContainer, { opacity: fade, transform: [{ scale: fade }] }]}> 
        <View style={styles.leafCircle}>
          <Text style={styles.logo}>🌿</Text>
        </View>
      </Animated.View>
      <Text style={styles.title}>LikasLunas PH</Text>
      <Text style={styles.subtitle}>Your offline guide to Filipino herbal wellness.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.large,
  },
  logoContainer: {
    width: width * 0.36,
    height: width * 0.36,
    borderRadius: (width * 0.36) / 2,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.large,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 12,
  },
  leafCircle: {
    backgroundColor: '#FFFFFF',
    width: width * 0.22,
    height: width * 0.22,
    borderRadius: (width * 0.22) / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 42,
  },
  title: {
    color: colors.primary,
    fontSize: 30,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.gray,
    marginTop: spacing.small,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
});
