import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing, radius, shadows } from '../styles/theme-enhanced';

/**
 * Enhanced Container Component
 * Provides consistent spacing and alignment
 */
export const Container = ({ children, style, padding = spacing.normal, horizontal = false }) => {
  return (
    <View
      style={[
        {
          paddingHorizontal: horizontal ? padding : 0,
          paddingVertical: horizontal ? 0 : padding,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

/**
 * Enhanced Card Component with consistent styling
 */
export const Card = ({ children, style, onPress, interactive = false }) => {
  return (
    <View
      style={[
        styles.card,
        interactive && styles.cardInteractive,
        style,
      ]}
    >
      {children}
    </View>
  );
};

/**
 * Spacer Component for consistent spacing
 */
export const Spacer = ({ height = spacing.normal, horizontal = false }) => (
  <View style={{ height: horizontal ? 0 : height, width: horizontal ? height : 0 }} />
);

/**
 * Row Component for horizontal layouts
 */
export const Row = ({ children, style, spacing: spacingValue = spacing.normal, centered = false, spread = false }) => {
  return (
    <View
      style={[
        styles.row,
        centered && styles.rowCentered,
        spread && styles.rowSpread,
        { gap: spacingValue },
        style,
      ]}
    >
      {children}
    </View>
  );
};

/**
 * Column Component for vertical layouts
 */
export const Column = ({ children, style, spacing: spacingValue = spacing.normal, centered = false }) => {
  return (
    <View
      style={[
        { gap: spacingValue },
        centered && styles.columnCentered,
        style,
      ]}
    >
      {children}
    </View>
  );
};

/**
 * Badge Component
 */
export const Badge = ({ text, type = 'info', style }) => {
  const badgeColors = {
    success: colors.status.success,
    warning: colors.status.warning,
    danger: colors.status.danger,
    info: colors.primary[600],
    primary: colors.primary[600],
    earth: colors.earth[700],
  };

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: badgeColors[type] + '20', borderColor: badgeColors[type] },
        style,
      ]}
    >
      <Text
        style={[
          styles.badgeText,
          { color: badgeColors[type] },
        ]}
      >
        {text}
      </Text>
    </View>
  );
};

/**
 * Section Header Component
 */
export const SectionHeader = ({ title, subtitle, action, style }) => {
  return (
    <View style={[styles.sectionHeader, style]}>
      <View style={styles.sectionHeaderContent}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
      </View>
      {action && <View>{action}</View>}
    </View>
  );
};

/**
 * Divider Component
 */
export const Divider = ({ horizontal = false, style }) => (
  <View
    style={[
      {
        backgroundColor: colors.divider,
        height: horizontal ? 1 : '100%',
        width: horizontal ? '100%' : 1,
      },
      style,
    ]}
  />
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    ...shadows.small,
    overflow: 'hidden',
  },
  cardInteractive: {
    ...shadows.medium,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  rowCentered: {
    alignItems: 'center',
  },
  rowSpread: {
    justifyContent: 'space-between',
  },
  columnCentered: {
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  sectionHeader: {
    paddingHorizontal: spacing.normal,
    paddingVertical: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  sectionHeaderContent: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary[900],
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});

export default {
  Container,
  Card,
  Spacer,
  Row,
  Column,
  Badge,
  SectionHeader,
  Divider,
};
