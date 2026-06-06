import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, shadow } from '../styles/theme';
import { quizData } from '../data/quizData';
import QuizCard from '../components/QuizCard';
import ScoreModal from '../components/ScoreModal';

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function HerbalQuizScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const questions = useMemo(() => shuffleArray(quizData).slice(0, 7), []);
  const currentQuestion = questions[currentIndex];
  const total = questions.length;
  const score = questions.reduce((sum, question) => {
    return sum + (answers[question.id] === question.answer ? 1 : 0);
  }, 0);

  const handleSelect = (option) => {
    setSelectedAnswer(option);
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: option }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      const nextSelected = answers[questions[currentIndex + 1]?.id] || '';
      setSelectedAnswer(nextSelected);
    } else {
      setSubmitted(true);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedAnswer('');
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Herbal Quiz</Text>
      <Text style={styles.subtitle}>Test your knowledge of traditional Filipino medicinal plants.</Text>
      <View style={styles.progressBox}>
        <Text style={styles.progressText}>Question {currentIndex + 1} of {total}</Text>
        <Text style={styles.progressText}>Score {score}</Text>
      </View>
      <QuizCard
        question={currentQuestion.question}
        options={currentQuestion.options}
        selected={selectedAnswer}
        onSelect={handleSelect}
      />
      <TouchableOpacity style={[styles.actionButton, !selectedAnswer && styles.disabled]} onPress={handleNext} disabled={!selectedAnswer}>
        <Text style={styles.actionText}>{currentIndex === questions.length - 1 ? 'Submit Quiz' : 'Next Question'}</Text>
      </TouchableOpacity>
      <ScoreModal visible={submitted} score={score} total={total} onRetry={handleRetry} onClose={() => setSubmitted(false)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  container: {
    paddingBottom: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.primary,
    marginTop: spacing.large,
    marginHorizontal: spacing.normal,
  },
  subtitle: {
    marginTop: 10,
    marginHorizontal: spacing.normal,
    color: colors.gray,
    lineHeight: 22,
    fontSize: 15,
    marginBottom: spacing.large,
  },
  progressBox: {
    marginHorizontal: spacing.normal,
    padding: spacing.normal,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    ...shadow,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  actionButton: {
    marginHorizontal: spacing.normal,
    marginTop: spacing.normal,
    backgroundColor: colors.secondary,
    borderRadius: 22,
    paddingVertical: 16,
    alignItems: 'center',
    ...shadow,
  },
  disabled: {
    backgroundColor: '#C5E1A5',
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
