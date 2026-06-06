import React from 'react';
import { Modal, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { colors, fontSizes, radius, shadow, spacing } from '../styles/theme';

type ScoreModalProps = {
  visible: boolean;
  score: number;
  total: number;
  onRetry: () => void;
  onClose: () => void;
};

export default function ScoreModal({ visible, score, total, onRetry, onClose }: ScoreModalProps) {
  const { width } = useWindowDimensions();
  const compact = width < 360;
  const percentage = Math.round((score / Math.max(total, 1)) * 100);
  const remark =
    percentage >= 85
      ? 'Herbal Master'
      : percentage >= 65
        ? 'Great Progress'
        : 'Keep Learning';

  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>Quiz Complete</Text>
          <Text style={styles.subtitle}>You scored {score} out of {total}.</Text>
          <View style={styles.remarkChip}>
            <Text style={styles.remarkText}>{remark} • {percentage}%</Text>
          </View>
          <View style={styles.resultsRow}>
            <Text style={styles.resultLabel}>Correct:</Text>
            <Text style={styles.resultValue}>{score}</Text>
          </View>
          <View style={styles.resultsRow}>
            <Text style={styles.resultLabel}>Total Questions:</Text>
            <Text style={styles.resultValue}>{total}</Text>
          </View>
          <View style={[styles.actionRow, compact && styles.actionRowCompact]}>
            <Pressable style={[styles.button, !compact && styles.buttonSpacer]} onPress={onRetry}>
              <Text style={styles.buttonText}>Retry</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.closeButton, compact && styles.closeButtonCompact]} onPress={onClose}>
              <Text style={[styles.buttonText, styles.closeButtonText]}>Close</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 22, 15, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.large,
  },
  card: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.xlarge,
    padding: spacing.large,
    alignItems: 'center',
    ...shadow,
  },
  title: {
    fontSize: fontSizes.xxl,
    fontWeight: '900',
    color: colors.primary,
  },
  subtitle: {
    marginTop: spacing.small,
    color: colors.muted,
    textAlign: 'center',
    fontSize: fontSizes.md,
  },
  remarkChip: {
    marginTop: spacing.normal,
    backgroundColor: colors.subtle,
    borderRadius: radius.large,
    paddingHorizontal: spacing.normal,
    paddingVertical: spacing.small,
  },
  remarkText: {
    color: colors.primary,
    fontWeight: '800',
    fontSize: fontSizes.sm,
  },
  resultsRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.medium,
  },
  resultLabel: {
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: '700',
  },
  resultValue: {
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: '900',
  },
  actionRow: {
    width: '100%',
    marginTop: spacing.large,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionRowCompact: {
    flexDirection: 'column',
  },
  button: {
    flex: 1,
    backgroundColor: colors.secondary,
    borderRadius: radius.large,
    paddingVertical: spacing.normal,
    alignItems: 'center',
  },
  buttonSpacer: {
    marginRight: spacing.small,
  },
  closeButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  closeButtonCompact: {
    marginTop: spacing.small,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  closeButtonText: {
    color: colors.primary,
  },
});
