import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Card from './ui/Card';
import { colors, fontSizes, radius, spacing } from '../styles/theme';

type HerbCardProps = {
  herb: {
    id: string;
    name: string;
    scientificName?: string;
    category?: string;
    image?: any;
    description?: string;
  };
  onPress?: () => void;
};

export default function HerbCard({ herb, onPress }: HerbCardProps) {
  const imageSource = herb.image
    ? typeof herb.image === 'number'
      ? herb.image
      : typeof herb.image === 'string'
        ? { uri: herb.image }
        : herb.image
    : undefined;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}>
      <Card style={styles.card}>
        {imageSource ? (
          <Image source={imageSource} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>No image</Text>
          </View>
        )}
        <View style={styles.content}>
          <Text style={styles.title}>{herb.name}</Text>
          {herb.scientificName ? <Text style={styles.subtitle}>{herb.scientificName}</Text> : null}
          {herb.category ? <Text style={styles.tag}>{herb.category}</Text> : null}
          {herb.description ? <Text style={styles.description} numberOfLines={2}>{herb.description}</Text> : null}
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    marginBottom: spacing.normal,
    borderRadius: radius.medium,
  },
  pressed: {
    opacity: 0.88,
  },
  card: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 150,
  },
  imagePlaceholder: {
    width: '100%',
    height: 150,
    backgroundColor: colors.subtle,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: colors.gray,
    fontSize: fontSizes.sm,
  },
  content: {
    padding: spacing.normal,
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    marginTop: spacing.xs,
    color: colors.muted,
    fontSize: fontSizes.sm,
  },
  tag: {
    marginTop: spacing.small,
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: '700',
  },
  description: {
    marginTop: spacing.small,
    color: colors.gray,
    fontSize: fontSizes.sm,
    lineHeight: 18,
  },
});

