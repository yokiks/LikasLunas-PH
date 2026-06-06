import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, fontSizes, radius, spacing } from '../styles/theme';

type SymptomChipProps = {
  label: string;
  selected?: boolean;
  active?: boolean;
  onPress?: () => void;
};

export default function SymptomChip({ label, selected = false, active = false, onPress }: SymptomChipProps) {
  const isSelected = selected || active;
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, isSelected && styles.selectedChip]}
    >
      <Text style={[styles.text, isSelected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: spacing.small,
    paddingHorizontal: spacing.medium,
    borderRadius: radius.large,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    marginRight: spacing.small,
    marginBottom: spacing.small,
  },
  selectedChip: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  text: {
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: '600',
  },
  selectedText: {
    color: '#FFFFFF',
  },
});

