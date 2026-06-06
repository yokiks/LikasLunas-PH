type HerbWithSymptomScores = {
  symptomScores: Record<string, number>;
  symptomsTreated?: string[];
  category: string;
};

export function generateSymptomRecommendations<T extends HerbWithSymptomScores>(
  selectedSymptoms: string[],
  herbs: T[]
) {
  const normalized = selectedSymptoms.map((symptom) => symptom.toLowerCase());
  const scoredHerbs = herbs.map((herb) => {
    const scoredSymptoms = normalized.map((symptom) => {
      const explicitScore = herb.symptomScores[symptom] ?? 0;
      const fallbackScore = herb.symptomsTreated?.map((item) => item.toLowerCase()).includes(symptom) ? 2 : 0;
      return { symptom, score: Math.max(explicitScore, fallbackScore) };
    });

    const matchedSymptoms = scoredSymptoms.filter((entry) => entry.score > 0).map((entry) => entry.symptom);
    const strength = scoredSymptoms.reduce((total, entry) => total + entry.score, 0);
    const reasons = matchedSymptoms.length
      ? `Supports ${matchedSymptoms.join(', ')} with traditional ${herb.category.toLowerCase()} care.`
      : '';

    return {
      ...herb,
      strength,
      matchedSymptoms,
      reasons,
    };
  });

  const sorted = scoredHerbs
    .filter((item) => item.strength > 0)
    .sort((a, b) => b.strength - a.strength || b.matchedSymptoms.length - a.matchedSymptoms.length);

  return sorted.slice(0, 3).map((item, index) => {
    let rank = 'Alternative Herbal Option';
    if (index === 0) rank = 'Highly Recommended';
    if (index === 1) rank = 'Moderately Helpful';
    return { ...item, rank };
  });
}
