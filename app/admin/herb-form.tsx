import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  useWindowDimensions,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { colors } from '../styles/theme';
import { herbImages } from '../utils/herbImages';
import {
  getHerbById,
  createHerb,
  updateHerb,
  HerbalRemedy,
  getCategories,
} from '../utils/adminStorage';
import {
  FormField,
  SelectField,
  ChipInput,
  SliderInput,
  AdminButton,
} from '../components/AdminFormComponents';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const COMMON_CATEGORIES = [
  'Respiratory',
  'Digestive',
  'Immune Boost',
  'Pain Relief',
  'Sleep Aid',
  'Anti-inflammatory',
  'Energy',
  'Skin Care',
];

const COMMON_SYMPTOMS = [
  'Cough',
  'Fever',
  'Headache',
  'Nausea',
  'Indigestion',
  'Insomnia',
  'Arthritis',
  'Anxiety',
  'Inflammation',
  'Wound Healing',
];

export default function HerbFormScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { herbId } = useLocalSearchParams<{ herbId?: string }>();
  const isEditing = !!herbId;
  const compact = width < 390;
  const defaultImage = typeof herbId === 'string' ? herbImages[herbId] : undefined;

  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [categories, setCategories] = useState<string[]>(COMMON_CATEGORIES);

  const [form, setForm] = useState({
    name: '',
    tagalogName: '',
    englishName: '',
    scientificName: '',
    category: '',
    description: '',
    medicinalUses: [] as string[],
    symptomsTreated: [] as string[],
    symptomScores: {} as Record<string, number>,
    preparationMethod: '',
    dosageGuide: '',
    precautions: [] as string[],
    warning: '',
    notRecommendedFor: '',
    funFact: '',
    tradition: '',
    imageBase64: '',
    imageName: '',
  });

  useEffect(() => {
    loadCategories();
    if (isEditing) {
      loadHerb();
    }
  }, []);

  const loadCategories = async () => {
    try {
      const cats = await getCategories();
      if (cats.length > 0) {
        setCategories([...COMMON_CATEGORIES, ...cats.filter(c => !COMMON_CATEGORIES.includes(c))]);
      }
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  const loadHerb = async () => {
    try {
      if (herbId && typeof herbId === 'string') {
        const herb = await getHerbById(herbId);
        if (herb) {
          setForm({
            name: herb.name,
            tagalogName: herb.tagalogName,
            englishName: herb.englishName,
            scientificName: herb.scientificName,
            category: herb.category,
            description: herb.description,
            medicinalUses: herb.medicinalUses || [],
            symptomsTreated: herb.symptomsTreated || [],
            symptomScores: herb.symptomScores || {},
            preparationMethod: herb.preparationMethod,
            dosageGuide: herb.dosageGuide,
            precautions: herb.precautions || [],
            warning: herb.warning,
            notRecommendedFor: herb.notRecommendedFor,
            funFact: herb.funFact,
            tradition: herb.tradition,
            imageBase64: herb.imageBase64 || '',
            imageName: herb.imageName || '',
          });
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load herb data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
        base64: true,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        setForm({
          ...form,
          imageBase64: asset.base64 || '',
          imageName: asset.fileName || `image_${Date.now()}.jpg`,
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
      console.error(error);
    }
  };

  const updateFormField = (field: keyof typeof form, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const addMedicinalUse = (use: string) => {
    setForm((prev) => {
      if (prev.medicinalUses.includes(use)) return prev;
      return { ...prev, medicinalUses: [...prev.medicinalUses, use] };
    });
  };

  const removeMedicinalUse = (index: number) => {
    setForm((prev) => ({
      ...prev,
      medicinalUses: prev.medicinalUses.filter((_, i) => i !== index),
    }));
  };

  const addSymptom = (symptom: string) => {
    setForm((prev) => {
      if (prev.symptomsTreated.includes(symptom)) return prev;
      return {
        ...prev,
        symptomsTreated: [...prev.symptomsTreated, symptom],
        symptomScores: { ...prev.symptomScores, [symptom]: prev.symptomScores[symptom] ?? 3 },
      };
    });
  };

  const removeSymptom = (index: number) => {
    setForm((prev) => {
      const symptom = prev.symptomsTreated[index];
      if (!symptom) return prev;
      const nextSymptoms = prev.symptomsTreated.filter((_, i) => i !== index);
      const nextScores = { ...prev.symptomScores };
      delete nextScores[symptom];
      return { ...prev, symptomsTreated: nextSymptoms, symptomScores: nextScores };
    });
  };

  const updateSymptomScore = (symptom: string, score: number) => {
    setForm((prev) => ({
      ...prev,
      symptomScores: { ...prev.symptomScores, [symptom]: score },
    }));
  };

  const addPrecaution = (precaution: string) => {
    setForm((prev) => {
      if (prev.precautions.includes(precaution)) return prev;
      return { ...prev, precautions: [...prev.precautions, precaution] };
    });
  };

  const removePrecaution = (index: number) => {
    setForm((prev) => ({
      ...prev,
      precautions: prev.precautions.filter((_, i) => i !== index),
    }));
  };

  const validateForm = (): boolean => {
    if (!form.name.trim()) {
      Alert.alert('Validation', 'Please enter herb name');
      return false;
    }
    if (!form.scientificName.trim()) {
      Alert.alert('Validation', 'Please enter scientific name');
      return false;
    }
    if (!form.category.trim()) {
      Alert.alert('Validation', 'Please select a category');
      return false;
    }
    if (!form.description.trim()) {
      Alert.alert('Validation', 'Please enter description');
      return false;
    }
    if (form.medicinalUses.length === 0) {
      Alert.alert('Validation', 'Please add at least one medicinal use');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      if (isEditing && herbId) {
        await updateHerb(herbId as string, form);
        Alert.alert('Success', 'Herb updated successfully!', [
          { text: 'OK', onPress: () => router.back() },
        ]);
      } else {
        await createHerb(form);
        Alert.alert('Success', 'Herb created successfully!', [
          { text: 'OK', onPress: () => router.back() },
        ]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to save herb');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <MaterialCommunityIcons
          name="loading"
          size={40}
          color={colors.primary}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {isEditing ? 'Edit Herb' : 'Add New Herb'}
          </Text>
          <View style={styles.placeholder} />
        </View>

        {/* Image Section */}
        <View style={[styles.section, compact && styles.sectionCompact]}>
          <Text style={styles.sectionTitle}>Herb Image</Text>
          {form.imageBase64 || defaultImage ? (
            <View style={styles.imageContainer}>
              <Image
                source={
                  form.imageBase64
                    ? { uri: `data:image/jpeg;base64,${form.imageBase64}` }
                    : defaultImage
                }
                style={styles.image}
                resizeMode="cover"
              />
              <TouchableOpacity
                style={styles.changeImageButton}
                onPress={pickImage}
              >
                <MaterialCommunityIcons name="camera" size={20} color="#FFF" />
                <Text style={styles.changeImageButtonText}>Change</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
              <MaterialCommunityIcons name="image-plus" size={40} color={colors.primary} />
              <Text style={styles.uploadButtonText}>Upload Image</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Basic Information */}
        <View style={[styles.section, compact && styles.sectionCompact]}>
          <Text style={styles.sectionTitle}>Basic Information</Text>
          <FormField
            label="Herb Name"
            value={form.name}
            onChangeText={(text) => updateFormField('name', text)}
            placeholder="e.g., Sambong"
          />
          <FormField
            label="Tagalog Name"
            value={form.tagalogName}
            onChangeText={(text) => updateFormField('tagalogName', text)}
            placeholder="e.g., Sambong"
          />
          <FormField
            label="English Name"
            value={form.englishName}
            onChangeText={(text) => updateFormField('englishName', text)}
            placeholder="e.g., Blumea Camphora"
          />
          <FormField
            label="Scientific Name"
            value={form.scientificName}
            onChangeText={(text) => updateFormField('scientificName', text)}
            placeholder="e.g., Blumea balsamifera"
          />
          <SelectField
            label="Category"
            value={form.category}
            options={categories}
            onSelect={(value) => updateFormField('category', value)}
          />
          <FormField
            label="Description"
            value={form.description}
            onChangeText={(text) => updateFormField('description', text)}
            placeholder="Brief description of the herb"
            multiline
            numberOfLines={3}
          />
        </View>

        {/* Medicinal Information */}
        <View style={[styles.section, compact && styles.sectionCompact]}>
          <Text style={styles.sectionTitle}>Medicinal Information</Text>
          <ChipInput
            label="Medicinal Uses"
            values={form.medicinalUses}
            onAdd={addMedicinalUse}
            onRemove={removeMedicinalUse}
            placeholder="e.g., Anti-inflammatory"
          />
        </View>

        {/* Symptoms */}
        <View style={[styles.section, compact && styles.sectionCompact]}>
          <Text style={styles.sectionTitle}>Symptoms Treated</Text>
          <ChipInput
            label="Add Symptoms"
            values={form.symptomsTreated}
            onAdd={addSymptom}
            onRemove={removeSymptom}
            placeholder="e.g., Cough"
          />
          {form.symptomsTreated.map((symptom) => (
            <SliderInput
              key={symptom}
              label={`${symptom} Effectiveness`}
              value={form.symptomScores[symptom] || 3}
              onChangeValue={(value) => updateSymptomScore(symptom, value)}
              min={1}
              max={5}
            />
          ))}
        </View>

        {/* Usage Instructions */}
        <View style={[styles.section, compact && styles.sectionCompact]}>
          <Text style={styles.sectionTitle}>Usage Instructions</Text>
          <FormField
            label="Preparation Method"
            value={form.preparationMethod}
            onChangeText={(text) => updateFormField('preparationMethod', text)}
            placeholder="e.g., Boil 1 teaspoon in water"
            multiline
            numberOfLines={2}
          />
          <FormField
            label="Dosage Guide"
            value={form.dosageGuide}
            onChangeText={(text) => updateFormField('dosageGuide', text)}
            placeholder="e.g., 1-2 cups daily"
            multiline
            numberOfLines={2}
          />
          <ChipInput
            label="Precautions"
            values={form.precautions}
            onAdd={addPrecaution}
            onRemove={removePrecaution}
            placeholder="e.g., Not for pregnant women"
          />
          <FormField
            label="Warnings"
            value={form.warning}
            onChangeText={(text) => updateFormField('warning', text)}
            placeholder="Important warnings"
            multiline
            numberOfLines={2}
          />
          <FormField
            label="Not Recommended For"
            value={form.notRecommendedFor}
            onChangeText={(text) => updateFormField('notRecommendedFor', text)}
            placeholder="e.g., People with heart conditions"
            multiline
            numberOfLines={2}
          />
        </View>

        {/* Additional Information */}
        <View style={[styles.section, compact && styles.sectionCompact]}>
          <Text style={styles.sectionTitle}>Additional Information</Text>
          <FormField
            label="Fun Fact"
            value={form.funFact}
            onChangeText={(text) => updateFormField('funFact', text)}
            placeholder="Interesting fact about the herb"
            multiline
            numberOfLines={2}
          />
          <FormField
            label="Traditional Use"
            value={form.tradition}
            onChangeText={(text) => updateFormField('tradition', text)}
            placeholder="Traditional use in Philippine medicine"
            multiline
            numberOfLines={2}
          />
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <AdminButton
            title={submitting ? 'Saving...' : (isEditing ? 'Update Herb' : 'Create Herb')}
            onPress={handleSubmit}
            loading={submitting}
            disabled={submitting}
          />
          <AdminButton
            title="Cancel"
            variant="secondary"
            onPress={() => router.back()}
            disabled={submitting}
          />
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  placeholder: {
    width: 24,
  },
  section: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  sectionCompact: {
    marginHorizontal: 12,
    paddingHorizontal: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 12,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 12,
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
  },
  changeImageButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  changeImageButtonText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  uploadButton: {
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    borderRadius: 8,
    minHeight: 132,
    paddingVertical: 32,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  uploadButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  buttonContainer: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
});
