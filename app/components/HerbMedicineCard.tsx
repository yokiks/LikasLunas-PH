import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import Card from './ui/Card';
import { colors, fontSizes, radius, spacing } from '../styles/theme';

type HerbMedicine = {
  id: string;
  localName: string;
  scientificName: string;
  englishName?: string;
  category: string;
  primaryUse: string;
  quickTip?: string;
  imageUrl?: string;
  imageSource?: any;
  dohApproved?: boolean;
};

type HerbMedicineCardProps = {
  herb: HerbMedicine;
  onPress?: () => void;
  wide?: boolean;
};

export default function HerbMedicineCard({ herb, onPress, wide = false }: HerbMedicineCardProps) {
  const { width } = useWindowDimensions();
  const compact = width < 360;
  const imageSource = herb.imageSource ?? (herb.imageUrl ? { uri: herb.imageUrl } : undefined);

  return (
    <Card style={[styles.card, wide && styles.cardWide]}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
      <View style={[styles.row, compact && styles.rowCompact]}>
        {imageSource ? (
          <Image source={imageSource} style={[styles.image, compact && styles.imageCompact]} resizeMode="cover" />
        ) : (
          <View style={[styles.imagePlaceholder, compact && styles.imageCompact]}>
            <Text style={styles.placeholderText}>Herb</Text>
          </View>
        )}
        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>{herb.localName}</Text>
            {herb.dohApproved ? <Text style={styles.badge}>DOH</Text> : null}
          </View>
          <Text style={styles.subtitle} numberOfLines={1}>{herb.scientificName}</Text>
          {herb.englishName ? <Text style={styles.englishName}>{herb.englishName}</Text> : null}
          <Text style={styles.primaryUse}>{herb.primaryUse}</Text>
          {herb.quickTip ? <Text style={styles.tip}>{herb.quickTip}</Text> : null}
        </View>
      </View>
      </TouchableOpacity>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.normal,
    padding: spacing.normal,
    flex: 1,
  },
  cardWide: {
    maxWidth: '49%',
  },
  row: {
    flexDirection: 'row',
  },
  rowCompact: {
    flexDirection: 'column',
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: radius.medium,
    marginRight: spacing.normal,
  },
  imageCompact: {
    width: '100%',
    height: 150,
    marginRight: 0,
    marginBottom: spacing.normal,
  },
  imagePlaceholder: {
    width: 90,
    height: 90,
    borderRadius: radius.medium,
    backgroundColor: colors.subtle,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: colors.muted,
    fontSize: fontSizes.sm,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: fontSizes.lg,
    fontWeight: '800',
    color: colors.text,
    flex: 1,
  },
  badge: {
    color: '#ffffff',
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.small,
    fontSize: fontSizes.xs,
    fontWeight: '700',
    overflow: 'hidden',
  },
  subtitle: {
    marginTop: spacing.xs,
    color: colors.muted,
    fontSize: fontSizes.sm,
  },
  englishName: {
    marginTop: 2,
    color: colors.text,
    fontSize: fontSizes.xs,
    fontWeight: '600',
  },
  primaryUse: {
    marginTop: spacing.small,
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: '600',
  },
  tip: {
    marginTop: spacing.small,
    color: colors.primary,
    fontSize: fontSizes.sm,
  },
});
