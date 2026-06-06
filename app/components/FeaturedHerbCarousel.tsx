import React, { useRef } from 'react';
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { colors, fontSizes, radius, shadow, spacing } from '../styles/theme';

type HerbCardItem = {
  id: string;
  name: string;
  scientificName?: string;
  category?: string;
  image?: any;
  description?: string;
};

type FeaturedHerbCarouselProps = {
  herbs: HerbCardItem[];
  onSelect: (herb: HerbCardItem) => void;
};

export default function FeaturedHerbCarousel({ herbs, onSelect }: FeaturedHerbCarouselProps) {
  const { width } = useWindowDimensions();
  const scrollX = useRef(new Animated.Value(0)).current;
  const cardWidth = Math.min(280, width * 0.72);

  return (
    <Animated.ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={cardWidth + spacing.small}
      decelerationRate="fast"
      contentContainerStyle={styles.scroll}
      onScroll={Animated.event(
        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
        { useNativeDriver: true }
      )}
      scrollEventThrottle={16}
    >
      {herbs.map((item, index) => {
        const inputRange = [
          (index - 1) * (cardWidth + spacing.small),
          index * (cardWidth + spacing.small),
          (index + 1) * (cardWidth + spacing.small),
        ];

        const scale = scrollX.interpolate({
          inputRange,
          outputRange: [0.94, 1, 0.94],
          extrapolate: 'clamp',
        });

        const imageSource = item.image
          ? typeof item.image === 'number'
            ? item.image
            : typeof item.image === 'string'
              ? { uri: item.image }
              : item.image
          : undefined;

        return (
          <Animated.View key={item.id} style={[styles.cardWrap, { width: cardWidth, transform: [{ scale }] }]}>
            <Pressable style={styles.card} onPress={() => onSelect(item)}>
              {imageSource ? (
                <Image source={imageSource} style={styles.image} resizeMode="cover" />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text style={styles.imagePlaceholderText}>Herbal spotlight</Text>
                </View>
              )}
              <View style={styles.content}>
                <Text style={styles.title}>{item.name}</Text>
                {item.scientificName ? <Text style={styles.subtitle}>{item.scientificName}</Text> : null}
                {item.category ? <Text style={styles.tag}>{item.category}</Text> : null}
              </View>
            </Pressable>
          </Animated.View>
        );
      })}
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingLeft: spacing.normal,
    paddingRight: spacing.large,
  },
  cardWrap: {
    marginRight: spacing.small,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.large,
    overflow: 'hidden',
    ...shadow,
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
  imagePlaceholderText: {
    color: colors.muted,
    fontSize: fontSizes.sm,
  },
  content: {
    padding: spacing.normal,
  },
  title: {
    fontSize: fontSizes.xl,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    marginTop: spacing.xs,
    color: colors.gray,
    fontSize: fontSizes.sm,
  },
  tag: {
    marginTop: spacing.small,
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: '700',
  },
});

