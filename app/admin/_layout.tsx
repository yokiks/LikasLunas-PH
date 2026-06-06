import React, { useEffect } from 'react';
import { Slot, useRouter, usePathname } from 'expo-router';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAdmin } from '../context/AdminContext';
import { colors } from '../styles/theme';

export default function AdminLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isLoading } = useAdmin();

  useEffect(() => {
    if (isLoading) return;

    const onLoginScreen = pathname?.startsWith('/admin/login');

    if (!isAuthenticated && !onLoginScreen) {
      router.replace('/admin/login');
    }

    if (isAuthenticated && onLoginScreen) {
      router.replace('/admin');
    }
  }, [isAuthenticated, isLoading, pathname, router]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return <Slot />;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});
