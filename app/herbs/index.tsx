import React, { useMemo, useState } from 'react';
import { FlatList, ScrollView, View, Text, StyleSheet, TouchableOpacity, useWindowDimensions, RefreshControl } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { colors, spacing, shadow } from '../styles/theme';
import SearchBar from '../components/SearchBar';
import HerbMedicineCard from '../components/HerbMedicineCard';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import RefreshSplash from '../components/RefreshSplash';
import { CatalogHerb, getCatalogHerbs } from '../utils/herbCatalog';

export default function HerbsIndexScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width >= 860;
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [catalogHerbs, setCatalogHerbs] = useState<CatalogHerb[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showSplash, setShowSplash] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      getCatalogHerbs().then(setCatalogHerbs);
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    setShowSplash(true);
    setTimeout(() => {
      getCatalogHerbs().then(setCatalogHerbs);
      setRefreshing(false);
      setShowSplash(false);
    }, 1100);
  };

  const categories = useMemo(() => ['All', ...new Set(catalogHerbs.map((herb) => herb.category))], [catalogHerbs]);

  const normalized = useMemo(
    () =>
      catalogHerbs.map((herb) => ({
        id: herb.id,
        localName: herb.tagalogName || herb.name,
        scientificName: herb.scientificName,
        englishName: herb.englishName,
        category: herb.category,
        primaryUse: herb.medicinalUses[0] ?? herb.description,
        quickTip: herb.funFact,
        imageSource: herb.image,
        dohApproved: true,
      })),
    [catalogHerbs]
  );

  const filteredHerbs = useMemo(() => {
    return normalized.filter((herb) => {
      const matchesSearch = herb.localName.toLowerCase().includes(search.toLowerCase()) ||
                           herb.scientificName.toLowerCase().includes(search.toLowerCase()) ||
                           herb.primaryUse.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || herb.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory, normalized]);

  return (
    <View style={styles.screen}>
    <FlatList
      data={filteredHerbs}
      numColumns={isWide ? 2 : 1}
      key={isWide ? 'wide' : 'compact'}
      columnWrapperStyle={isWide ? styles.rowWrap : undefined}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <HerbMedicineCard
          herb={item}
          wide={isWide}
          onPress={() => router.push(`/herb-detail?herbId=${item.id}`)}
        />
      )}
      ListHeaderComponent={
        <>
      <Text style={styles.title}>DOH Verified Herbs</Text>
      <Text style={styles.subtitle}>Explore professional profiles of Philippines' approved medicinal herbs.</Text>

      <View style={styles.dohBadge}>
        <MaterialCommunityIcons name="certificate" size={20} color="#FFFFFF" />
        <Text style={styles.dohText}>Department of Health Verified Catalog</Text>
      </View>

      <SearchBar value={search} onChange={setSearch} />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll} contentContainerStyle={styles.chipContainer}>
        {categories.map((category) => {
          const active = category === activeCategory;
          return (
            <TouchableOpacity key={category} style={[styles.categoryChip, active && styles.activeChip]} onPress={() => setActiveCategory(category)}>
              <Text style={[styles.chipText, active && styles.activeChipText]}>{category}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
        </>
      }
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      ListEmptyComponent={<Text style={styles.emptyMessage}>No herbs match your search. Try another keyword.</Text>}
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
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.primary,
    marginTop: spacing.large,
  },
  subtitle: {
    marginTop: 8,
    color: colors.gray,
    fontSize: 15,
    marginBottom: spacing.normal,
  },
  dohBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.normal,
    paddingVertical: spacing.small,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: spacing.normal,
  },
  dohText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: spacing.small,
  },
  chipScroll: {
    marginBottom: spacing.normal,
  },
  chipContainer: {
    paddingRight: spacing.normal,
  },
  categoryChip: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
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
  rowWrap: {
    justifyContent: 'space-between',
    gap: 12,
  },
  emptyMessage: {
    marginTop: spacing.large,
    color: colors.gray,
    textAlign: 'center',
    fontSize: 15,
  },
});

