import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../styles/theme';
import { exportData } from '../utils/adminStorage';

export default function AdminExportScreen() {
  const router = useRouter();
  const [jsonData, setJsonData] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const rawData = await exportData();
      setJsonData(rawData);
    } catch (error) {
      Alert.alert('Error', 'Failed to prepare export data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>Export Data</Text>
        <Text style={styles.subtitle}>Copy the JSON below to create a backup or share with your mobile data process.</Text>
      </View>

      {loading ? <ActivityIndicator size="large" color={colors.primary} style={styles.loader} /> : null}

      <TextInput
        style={styles.jsonOutput}
        value={jsonData}
        multiline
        editable={false}
        textAlignVertical="top"
        placeholder={loading ? 'Preparing export data...' : 'No data available.'}
        placeholderTextColor="#999"
      />

      <TouchableOpacity style={styles.doneButton} onPress={() => router.back()}>
        <Text style={styles.doneButtonText}>Done</Text>
      </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
  jsonOutput: {
    minHeight: 320,
    backgroundColor: '#FFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DDD',
    padding: 16,
    fontSize: 12,
    color: colors.text,
    marginBottom: 20,
  },
  loader: {
    marginBottom: 12,
  },
  doneButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  doneButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
