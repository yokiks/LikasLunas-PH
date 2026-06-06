import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../styles/theme';
import { herbalData } from '../data/herbalData';
import SearchBar from '../components/SearchBar';
import HerbCard from '../components/HerbCard';
import { TouchableOpacity } from 'react-native';

export default function HerbalLibraryScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => ['All', ...new Set(herbalData.map((herb) => herb.category))], []);

  const filteredHerbs = useMemo(() => {
    return herbalData.filter((herb) => {
      const matchesSearch = herb.name.toLowerCase().includes(search.toLowerCase()) || herb.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || herb.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Herbal Library</Text>
      <Text style={styles.subtitle}>Filter the DOH-approved Filipino medicinal plants.</Text>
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
      <View style={styles.cardsContainer}>
        {filteredHerbs.map((herb) => (
          <HerbCard key={herb.id} herb={herb} onPress={() => navigation.navigate('HerbDetail', { herbId: herb.id })} />
        ))}
        {filteredHerbs.length === 0 && <Text style={styles.emptyMessage}>No herbs match your search. Try another keyword.</Text>}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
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
    marginHorizontal: spacing.normal,
  },
  subtitle: {
    marginTop: 8,
    marginHorizontal: spacing.normal,
    color: colors.gray,
    fontSize: 15,
    marginBottom: spacing.normal,
  },
  chipScroll: {
    paddingLeft: spacing.normal,
    marginBottom: spacing.normal,
  },
  chipContainer: {
    paddingRight: spacing.normal,
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  cardsContainer: {
    paddingBottom: spacing.large,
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
  emptyMessage: {
    marginTop: spacing.large,
    color: colors.gray,
    textAlign: 'center',
    fontSize: 15,
  },
});
