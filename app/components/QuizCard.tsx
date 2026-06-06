import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Card from './ui/Card';
import { colors, fontSizes, radius, spacing } from '../styles/theme';

type QuizCardProps = {
  question: string;
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
};

export default function QuizCard({ question, options, selected, onSelect }: QuizCardProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.question}>{question}</Text>
      <View style={styles.optionList}>
        {options.map((option) => {
          const isSelected = option === selected;
          return (
            <Pressable
              key={option}
              style={({ pressed }) => [
                styles.option,
                isSelected && styles.selectedOption,
                pressed && styles.pressedOption,
              ]}
              onPress={() => onSelect(option)}
            >
              <Text style={[styles.optionText, isSelected && styles.selectedOptionText]}>{option}</Text>
            </Pressable>
          );
        })}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.normal,
    marginTop: spacing.normal,
  },
  question: {
    fontSize: fontSizes.md,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.small,
  },
  optionList: {
    marginTop: spacing.xs,
  },
  option: {
    backgroundColor: colors.subtle,
    borderRadius: radius.medium,
    paddingVertical: spacing.small,
    paddingHorizontal: spacing.normal,
    marginBottom: spacing.xs,
  },
  selectedOption: {
    backgroundColor: colors.primary,
  },
  pressedOption: {
    opacity: 0.8,
  },
  optionText: {
    color: colors.text,
    fontSize: fontSizes.sm,
  },
  selectedOptionText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

