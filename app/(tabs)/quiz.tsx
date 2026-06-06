import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, RefreshControl } from 'react-native';
import { colors, spacing, shadow } from '../styles/theme';
import { quizData } from '../data/quizData';
import QuizCard from '../components/QuizCard';
import ScoreModal from '../components/ScoreModal';
import RefreshSplash from '../components/RefreshSplash';

function shuffleArray(array: any[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function HerbalQuizScreen() {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [refreshing, setRefreshing] = useState(false);
  const [showSplash, setShowSplash] = useState(false);

  const questions = useMemo(() => {
    const base = shuffleArray(quizData)
      .slice(0, 10)
      .map((question) => ({ ...question, options: shuffleArray(question.options) }));
    return base;
  }, []);
  const currentQuestion = questions[currentIndex];
  const total = questions.length;
  const score = questions.reduce((sum, question) => {
    return sum + (answers[question.id] === question.answer ? 1 : 0);
  }, 0);
  const progress = ((currentIndex + 1) / total) * 100;

  useEffect(() => {
    if (!started) return;
    if (submitted) return;
    if (timeLeft <= 0) {
      handleNext(true);
      return;
    }
    const timeoutId = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(timeoutId);
  }, [timeLeft, submitted, started]);

  const handleSelect = (option: string) => {
    setSelectedAnswer(option);
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: option }));
  };

  const handleNext = (forced = false) => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      const nextSelected = answers[questions[currentIndex + 1]?.id] || '';
      setSelectedAnswer(nextSelected);
      setTimeLeft(20);
    } else {
      setSubmitted(true);
    }

    if (forced && !selectedAnswer) {
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: '' }));
    }
  };

  const handleRetry = () => {
    setStarted(false);
    setCurrentIndex(0);
    setSelectedAnswer('');
    setAnswers({});
    setSubmitted(false);
    setTimeLeft(20);
  };

  const onRefresh = () => {
    setRefreshing(true);
    setShowSplash(true);
    setTimeout(() => {
      handleRetry();
      setRefreshing(false);
      setShowSplash(false);
    }, 900);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
    >
      <View style={styles.heroCard}>
        <Text style={styles.title}>Herbal Quiz</Text>
        <Text style={styles.subtitle}>Test your knowledge of traditional Filipino medicinal plants.</Text>
      </View>
      {!started ? (
        <View style={styles.startCard}>
          <Text style={styles.startTitle}>Ready to begin?</Text>
          <Text style={styles.startSubtitle}>This quiz has {total} questions based on the DOH-approved herbs in your library.</Text>
          <TouchableOpacity
            style={styles.startButton}
            onPress={() => {
              setStarted(true);
              setCurrentIndex(0);
              setSelectedAnswer('');
              setAnswers({});
              setSubmitted(false);
              setTimeLeft(20);
            }}
            activeOpacity={0.85}
          >
            <Text style={styles.startButtonText}>Start Quiz</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <View style={styles.progressBox}>
            <Text style={styles.progressText}>Question {currentIndex + 1} of {total}</Text>
            <Text style={styles.progressText}>Score {score} • {timeLeft}s</Text>
          </View>
          <QuizCard
            question={currentQuestion.question}
            options={currentQuestion.options}
            selected={selectedAnswer}
            onSelect={handleSelect}
          />
          <TouchableOpacity style={[styles.actionButton, !selectedAnswer && styles.disabled]} onPress={() => handleNext()} disabled={!selectedAnswer}>
            <Text style={styles.actionText}>{currentIndex === questions.length - 1 ? 'Submit Quiz' : 'Next Question'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={handleRetry} activeOpacity={0.85}>
            <Text style={styles.secondaryButtonText}>End Quiz</Text>
          </TouchableOpacity>
          <ScoreModal visible={submitted} score={score} total={total} onRetry={handleRetry} onClose={() => setSubmitted(false)} />
        </>
      )}
      <RefreshSplash visible={showSplash} />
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
    marginHorizontal: 0,
    color: colors.gray,
    lineHeight: 22,
    fontSize: 15,
    marginBottom: spacing.large,
  },
  heroCard: {
    margin: spacing.normal,
    marginBottom: spacing.small,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: spacing.large,
    ...shadow,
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
  progressTrack: {
    marginHorizontal: spacing.normal,
    marginBottom: spacing.small,
    height: 10,
    borderRadius: 20,
    backgroundColor: '#DCE9DD',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.secondary,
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
  startCard: {
    margin: spacing.normal,
    padding: spacing.large,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    ...shadow,
  },
  startTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.primary,
  },
  startSubtitle: {
    marginTop: spacing.small,
    color: colors.gray,
    lineHeight: 21,
  },
  startButton: {
    marginTop: spacing.large,
    backgroundColor: colors.primary,
    borderRadius: 22,
    paddingVertical: 14,
    alignItems: 'center',
    ...shadow,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  secondaryButton: {
    marginHorizontal: spacing.normal,
    marginTop: spacing.small,
    borderRadius: 22,
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '900',
  },
});

