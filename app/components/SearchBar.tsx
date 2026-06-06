import React from 'react';
import { StyleSheet, TextInput, View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Card from './ui/Card';
import { colors, fontSizes, radius, spacing } from '../styles/theme';

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function SearchBar({ value, onChange, placeholder = 'Search herbs and documents' }: SearchBarProps) {
  return (
    <Card style={styles.container}>
      <View style={styles.inputWrapper}>
        <MaterialCommunityIcons name="magnify" size={20} color={colors.muted} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          value={value}
          onChangeText={onChange}
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          returnKeyType="search"
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.normal,
    paddingHorizontal: spacing.small,
    paddingVertical: spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: spacing.small,
  },
  input: {
    flex: 1,
    fontSize: fontSizes.md,
    color: colors.text,
    minHeight: 44,
  },
});

