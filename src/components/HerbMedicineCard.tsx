import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, shadow } from '../styles/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface HerbMedicine {
  id: string;
  localName: string;
  scientificName: string;
  englishName: string;
  category: string;
  primaryUse: string;
  treats: string[];
  preparationMethod: string;
  usageProcedure: string;
  plantDescription: string;
  availability: string;
  safetyWarning: string;
  quickTip: string;
  dohApproved: boolean;
  imageUrl: string;
}

interface HerbMedicineCardProps {
  herb: HerbMedicine;
}

const herbImages: Record<string, any> = {
  akapulko: require('../images/akapulko.jpg'),
  ampalaya: require('../images/ampalaya.jpg'),
  bawang: require('../images/bawang.jpg'),
  bayabas: require('../images/bayabas.jpg'),
  lagundi: require('../images/lagundi.jpg'),
  'niyog-niyogan': require('../images/niyog-niyogan.jpg'),
  sambong: require('../images/sambong.jpg'),
  'tsaang-gubat': require('../images/tsaang-gubat.jpg'),
  'ulasimang-bato': require('../images/ulasimang-bato.jpg'),
  'yerba-buena': require('../images/yerba-buena.jpg'),
};

export default function HerbMedicineCard({ herb }: HerbMedicineCardProps) {
  const router = useRouter();
  const imageSource = herbImages[herb.id] || (herb.imageUrl ? { uri: herb.imageUrl } : undefined);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/herbs/${herb.id}`)}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        {imageSource ? (
          <Image source={imageSource} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.imagePlaceholder}>
            <MaterialCommunityIcons name="leaf" size={40} color={colors.secondary} />
          </View>
        )}
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.herbName}>{herb.localName}</Text>
        <Text style={styles.herbScientific}>{herb.scientificName}</Text>
        <Text style={styles.herbCategory}>{herb.category}</Text>
        <Text style={styles.herbUse}>{herb.primaryUse}</Text>
      </View>
      <View style={styles.dohVerifiedBadge}>
        <MaterialCommunityIcons name="check-circle" size={16} color="#4CAF50" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.normal,
    marginBottom: spacing.normal,
    ...shadow,
    position: 'relative',
  },
  imageContainer: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: spacing.normal,
    backgroundColor: colors.subtle,
  },
  image: {
    width: '100%',
    height: 120,
  },
  imagePlaceholder: {
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
  },
  herbName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
  },
  herbScientific: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
  herbCategory: {
    fontSize: 13,
    color: colors.secondary,
    fontWeight: '700',
    marginTop: 4,
  },
  herbUse: {
    fontSize: 12,
    color: colors.text,
    marginTop: 4,
    lineHeight: 16,
  },
  dohVerifiedBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 2,
  },
});