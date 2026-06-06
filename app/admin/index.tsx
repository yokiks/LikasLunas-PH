import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  TextInput,
  Image,
  useWindowDimensions,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../styles/theme';
import { useAdmin } from '../context/AdminContext';
import {
  getAllHerbs,
  deleteHerb,
  getDataStats,
  HerbalRemedy,
} from '../utils/adminStorage';
import { herbImages } from '../utils/herbImages';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function AdminDashboardScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const compact = width < 390;
  const { logout } = useAdmin();
  const [herbs, setHerbs] = useState<HerbalRemedy[]>([]);
  const [filteredHerbs, setFilteredHerbs] = useState<HerbalRemedy[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState<{ totalHerbs: number; totalCategories: number; lastUpdated: string | null }>({
    totalHerbs: 0,
    totalCategories: 0,
    lastUpdated: null,
  });

  useEffect(() => {
    loadHerbs();
  }, []);

  useEffect(() => {
    filterHerbs();
  }, [searchQuery, herbs]);

  const loadHerbs = async () => {
    try {
      setLoading(true);
      const allHerbs = await getAllHerbs();
      const herbStats = await getDataStats();
      setHerbs(allHerbs);
      setStats(herbStats);
    } catch (error) {
      Alert.alert('Error', 'Failed to load herbs');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filterHerbs = () => {
    if (!searchQuery.trim()) {
      setFilteredHerbs(herbs);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = herbs.filter(
      (herb) =>
        herb.name.toLowerCase().includes(query) ||
        herb.scientificName.toLowerCase().includes(query) ||
        herb.englishName.toLowerCase().includes(query)
    );
    setFilteredHerbs(filtered);
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert('Delete Herb', `Are you sure you want to delete "${name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            const success = await deleteHerb(id);
            if (success) {
              Alert.alert('Success', 'Herb deleted successfully');
              loadHerbs();
            } else {
              Alert.alert('Error', 'Failed to delete herb');
            }
          } catch (error) {
            Alert.alert('Error', 'Failed to delete herb');
            console.error(error);
          }
        },
      },
    ]);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/(tabs)/about');
        },
      },
    ]);
  };

  const getHerbImageSource = (herb: HerbalRemedy) => {
    if (herb.imageBase64) {
      return { uri: `data:image/jpeg;base64,${herb.imageBase64}` };
    }
    return herbImages[herb.id];
  };

  const renderHerbCard = ({ item }: { item: HerbalRemedy }) => (
    <View style={[styles.herbCard, compact && styles.herbCardCompact]}>
      {getHerbImageSource(item) ? (
        <Image source={getHerbImageSource(item)} style={[styles.herbImage, compact && styles.herbCardCompactImage]} />
      ) : (
        <View style={[styles.herbImagePlaceholder, compact && styles.herbCardCompactImage]}>
          <MaterialCommunityIcons name="leaf" size={30} color="#9E9E9E" />
        </View>
      )}
      <View style={styles.herbInfo}>
        <Text style={styles.herbName}>{item.name}</Text>
        <Text style={styles.herbScientific} numberOfLines={1}>
          {item.scientificName}
        </Text>
        <Text style={styles.herbCategory}>{item.category}</Text>
        <Text style={styles.herbDescription} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
      <View style={[styles.herbActions, compact && styles.herbActionsCompact]}>
      <TouchableOpacity
          style={styles.actionButton}
          accessibilityRole="button"
          accessibilityLabel={`Edit ${item.name}`}
          onPress={() =>
            router.push({
              pathname: '/admin/herb-form',
              params: { herbId: item.id },
            })
          }
        >
          <MaterialCommunityIcons name="pencil" size={18} color={colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          accessibilityRole="button"
          accessibilityLabel={`Delete ${item.name}`}
          onPress={() => handleDelete(item.id, item.name)}
        >
          <MaterialCommunityIcons name="trash-can" size={18} color="#C62828" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Admin Dashboard</Text>
          <Text style={styles.headerSubtitle}>Manage herbal remedies</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} accessibilityRole="button" accessibilityLabel="Logout">
          <MaterialCommunityIcons name="logout" size={20} color="#C62828" />
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalHerbs}</Text>
          <Text style={styles.statLabel}>Total Herbs</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalCategories}</Text>
          <Text style={styles.statLabel}>Categories</Text>
        </View>
      </View>
      {stats.lastUpdated ? (
        <Text style={styles.lastUpdated}>Last updated {new Date(stats.lastUpdated).toLocaleDateString()}</Text>
      ) : null}

      {/* Search */}
      <View style={styles.searchContainer}>
        <MaterialCommunityIcons name="magnify" size={20} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search herbs..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtonsContainer}>
        <TouchableOpacity
          style={[styles.actionBtn, styles.actionBtnPrimary]}
          onPress={() => router.push('/admin/herb-form')}
          accessibilityRole="button"
          accessibilityLabel="Add herb"
        >
          <MaterialCommunityIcons name="plus" size={20} color="#FFF" />
          <Text style={styles.actionBtnText}>Add Herb</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, styles.actionBtnSecondary]}
          onPress={() => router.push('/admin/export')}
          accessibilityRole="button"
          accessibilityLabel="Export herb data"
        >
          <MaterialCommunityIcons name="download" size={20} color={colors.primary} />
          <Text style={[styles.actionBtnText, { color: colors.primary }]}>Export</Text>
        </TouchableOpacity>
      </View>

      {/* Herbs List */}
      <FlatList
        data={filteredHerbs}
        renderItem={renderHerbCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={loadHerbs} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            {loading ? (
              <>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={styles.emptyText}>Loading herbs...</Text>
              </>
            ) : (
              <>
                <MaterialCommunityIcons
                  name={searchQuery.trim() ? 'magnify-close' : 'leaf'}
                  size={48}
                  color="#CCC"
                />
                <Text style={styles.emptyText}>{searchQuery.trim() ? 'No matching herbs' : 'No herbs found'}</Text>
                <Text style={styles.emptySubtext}>
                  {searchQuery.trim() ? 'Try another keyword or clear your search.' : 'Add your first herb to begin managing the catalog.'}
                </Text>
              </>
            )}
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  logoutButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  lastUpdated: {
    marginHorizontal: 16,
    marginBottom: 8,
    color: '#666',
    fontSize: 12,
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 8,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.text,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  actionBtnPrimary: {
    backgroundColor: colors.primary,
  },
  actionBtnSecondary: {
    backgroundColor: '#E8F5E9',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  actionBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  herbCard: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    marginBottom: 12,
    overflow: 'hidden',
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  herbCardCompact: {
    flexDirection: 'column',
  },
  herbImage: {
    width: 80,
    height: 80,
    backgroundColor: '#F5F5F5',
    resizeMode: 'cover',
  },
  herbCardCompactImage: {
    width: '100%',
    height: 150,
  },
  herbImagePlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  herbInfo: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    justifyContent: 'center',
  },
  herbName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
  },
  herbScientific: {
    fontSize: 11,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 2,
  },
  herbCategory: {
    fontSize: 10,
    color: '#999',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  herbDescription: {
    fontSize: 11,
    color: '#666',
    marginTop: 4,
  },
  herbActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    gap: 8,
  },
  herbActionsCompact: {
    justifyContent: 'flex-end',
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    backgroundColor: 'rgba(198, 40, 40, 0.1)',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    marginTop: 12,
    fontWeight: '700',
  },
  emptySubtext: {
    marginTop: 6,
    color: '#999',
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});
