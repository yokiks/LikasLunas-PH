import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, Pressable, useWindowDimensions } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { colors, spacing, shadow } from '../styles/theme';
import SearchBar from '../components/SearchBar';
import HerbCard from '../components/HerbCard';
import RefreshSplash from '../components/RefreshSplash';
import { getCatalogHerbs, CatalogHerb } from '../utils/herbCatalog';

export default function HerbalLibraryScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width >= 840;
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [catalogHerbs, setCatalogHerbs] = useState<CatalogHerb[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showSplash, setShowSplash] = useState(false);

  const loadCatalog = useCallback(async () => {
    const herbs = await getCatalogHerbs();
    setCatalogHerbs(herbs);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadCatalog();
    }, [loadCatalog])
  );

  const categories = useMemo(() => ['All', ...new Set(catalogHerbs.map((herb) => herb.category))], [catalogHerbs]);

  const filteredHerbs = useMemo(() => {
    const query = search.toLowerCase();
    return catalogHerbs.filter((herb) => {
      const matchesSearch = herb.name.toLowerCase().includes(query) || herb.description.toLowerCase().includes(query);
      const matchesCategory = activeCategory === 'All' || herb.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory, catalogHerbs]);

  const herbCount = filteredHerbs.length;

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setShowSplash(true);
    setTimeout(() => {
      loadCatalog();
      setRefreshing(false);
      setShowSplash(false);
      setSearch('');
      setActiveCategory('All');
    }, 1100);
  }, [loadCatalog]);

  const handleNavigate = useCallback(
    (id: string) => {
      router.push(`/herb-detail?herbId=${id}`);
    },
    [router]
  );

  const listHeader = useMemo(
    () => (
      <View style={styles.headerContainer}>
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Herbal Library</Text>
          <Text style={styles.heroSubtitle}>Filter DOH-approved Filipino medicinal plants and discover trusted herb details.</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>{herbCount} herbs available</Text>
            <Text style={styles.summaryText}>{activeCategory === 'All' ? 'All categories' : activeCategory}</Text>
          </View>
        </View>
        <SearchBar value={search} onChange={setSearch} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll} contentContainerStyle={styles.chipContainer}>
          {categories.map((category) => {
            const active = category === activeCategory;
            return (
              <Pressable
                key={category}
                style={({ pressed }) => [styles.categoryChip, active && styles.activeChip, pressed && styles.pressedButton]}
                onPress={() => setActiveCategory(category)}
                accessibilityRole="button"
                accessibilityLabel={`Filter by ${category}`}
              >
                <Text style={[styles.chipText, active && styles.activeChipText]}>{category}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    ),
    [activeCategory, categories, herbCount, search]
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={filteredHerbs}
        keyExtractor={(item) => item.id}
        numColumns={isWide ? 2 : 1}
        key={isWide ? 'wide' : 'compact'}
        columnWrapperStyle={isWide ? styles.columnWrapper : undefined}
        contentContainerStyle={styles.contentContainer}
        ListHeaderComponent={listHeader}
        renderItem={({ item }) => (
          <View style={[styles.cardColumn, isWide && styles.cardColumnWide]}>
            <HerbCard herb={item} onPress={() => handleNavigate(item.id)} />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No herbs match your search</Text>
            <Text style={styles.emptySubtitle}>Try a different keyword, or reset your filter.</Text>
          </View>
        }
        keyboardShouldPersistTaps="handled"
        refreshing={refreshing}
        onRefresh={onRefresh}
        showsVerticalScrollIndicator={false}
      />
      <RefreshSplash visible={showSplash} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.normal,
  },
  headerContainer: {
    paddingTop: spacing.large,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: 28,
    padding: spacing.normal,
    marginBottom: spacing.large,
    ...shadow,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.primary,
  },
  heroSubtitle: {
    marginTop: spacing.small,
    color: colors.gray,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: spacing.large,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryText: {
    color: colors.text,
    fontWeight: '700',
  },
  chipScroll: {
    paddingBottom: spacing.normal,
  },
  chipContainer: {
    paddingRight: spacing.normal,
    alignItems: 'center',
  },
  cardColumn: {
    width: '100%',
  },
  cardColumnWide: {
    width: '48%',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: spacing.normal,
  },
  categoryChip: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 22,
    backgroundColor: colors.surface,
    marginRight: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  activeChip: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    color: colors.text,
    fontWeight: '700',
  },
  activeChipText: {
    color: '#FFFFFF',
  },
  emptyState: {
    marginTop: spacing.large,
    padding: spacing.large,
    backgroundColor: colors.surface,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  emptyTitle: {
    fontWeight: '800',
    color: colors.primary,
    fontSize: 18,
    marginBottom: spacing.small,
  },
  emptySubtitle: {
    color: colors.gray,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },
  pressedButton: {
    opacity: 0.85,
  },
});

