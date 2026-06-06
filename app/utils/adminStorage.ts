import AsyncStorage from '@react-native-async-storage/async-storage';
import { herbalData } from '../data/herbalData';

// Admin data storage key
const ADMIN_DATA_KEY = 'likaslunas_admin_data';
const ADMIN_AUTH_KEY = 'likaslunas_admin_auth';
const ADMIN_DELETED_IDS_KEY = 'likaslunas_admin_deleted_ids';

// Admin credentials (for development)
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'LikasLunas2024',
};

export interface HerbalRemedy {
  id: string;
  name: string;
  scientificName: string;
  englishName: string;
  tagalogName: string;
  category: string;
  description: string;
  medicinalUses: string[];
  symptomsTreated: string[];
  symptomScores: Record<string, number>;
  preparationMethod: string;
  dosageGuide: string;
  precautions: string[];
  warning: string;
  notRecommendedFor: string;
  funFact: string;
  tradition: string;
  imageBase64?: string;
  imageName?: string;
  createdAt: string;
  updatedAt: string;
}

type StaticHerb = Omit<HerbalRemedy, 'createdAt' | 'updatedAt' | 'imageBase64' | 'imageName'> & {
  image?: any;
};

export interface AdminAuthToken {
  token: string;
  expiresAt: number;
}

// ===== Authentication =====
export async function validateAdminCredentials(
  username: string,
  password: string
): Promise<boolean> {
  return (
    username === ADMIN_CREDENTIALS.username &&
    password === ADMIN_CREDENTIALS.password
  );
}

export async function setAdminAuthToken(token: string): Promise<void> {
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
  const authData: AdminAuthToken = { token, expiresAt };
  await AsyncStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(authData));
}

export async function getAdminAuthToken(): Promise<string | null> {
  try {
    const authData = await AsyncStorage.getItem(ADMIN_AUTH_KEY);
    if (!authData) return null;

    const { token, expiresAt } = JSON.parse(authData) as AdminAuthToken;
    if (Date.now() > expiresAt) {
      await clearAdminAuthToken();
      return null;
    }
    return token;
  } catch {
    return null;
  }
}

export async function clearAdminAuthToken(): Promise<void> {
  await AsyncStorage.removeItem(ADMIN_AUTH_KEY);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const token = await getAdminAuthToken();
  return token !== null;
}

// ===== CRUD Operations =====
function mapStaticHerbToRemedy(herb: StaticHerb): HerbalRemedy {
  return {
    id: herb.id,
    name: herb.name,
    scientificName: herb.scientificName,
    englishName: herb.englishName,
    tagalogName: herb.tagalogName,
    category: herb.category,
    description: herb.description,
    medicinalUses: herb.medicinalUses,
    symptomsTreated: herb.symptomsTreated,
    symptomScores: herb.symptomScores,
    preparationMethod: herb.preparationMethod,
    dosageGuide: herb.dosageGuide,
    precautions: herb.precautions,
    warning: herb.warning,
    notRecommendedFor: herb.notRecommendedFor,
    funFact: herb.funFact,
    tradition: herb.tradition,
    createdAt: new Date(0).toISOString(),
    updatedAt: new Date(0).toISOString(),
  };
}

async function getStoredHerbs(): Promise<HerbalRemedy[]> {
  try {
    const data = await AsyncStorage.getItem(ADMIN_DATA_KEY);
    return data ? (JSON.parse(data) as HerbalRemedy[]) : [];
  } catch {
    return [];
  }
}

async function getDeletedIds(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(ADMIN_DELETED_IDS_KEY);
    const parsed = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function getAllHerbs(): Promise<HerbalRemedy[]> {
  const storedHerbs = await getStoredHerbs();
  const deletedIds = await getDeletedIds();
  const deletedIdSet = new Set(deletedIds);

  const staticHerbs = (herbalData as unknown as StaticHerb[])
    .map(mapStaticHerbToRemedy)
    .filter((herb) => !deletedIdSet.has(herb.id));

  const mergedById = new Map<string, HerbalRemedy>();
  staticHerbs.forEach((herb) => mergedById.set(herb.id, herb));
  storedHerbs.forEach((herb) => {
    if (deletedIdSet.has(herb.id)) return;
    const existing = mergedById.get(herb.id);
    mergedById.set(herb.id, existing ? { ...existing, ...herb } : herb);
  });

  return Array.from(mergedById.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export async function getHerbById(id: string): Promise<HerbalRemedy | null> {
  try {
    const herbs = await getAllHerbs();
    return herbs.find((herb) => herb.id === id) || null;
  } catch {
    return null;
  }
}

export async function createHerb(herb: Omit<HerbalRemedy, 'id' | 'createdAt' | 'updatedAt'>): Promise<HerbalRemedy> {
  const herbs = await getStoredHerbs();
  const newHerb: HerbalRemedy = {
    ...herb,
    id: `herb_${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  herbs.push(newHerb);
  await AsyncStorage.setItem(ADMIN_DATA_KEY, JSON.stringify(herbs));
  return newHerb;
}

export async function updateHerb(
  id: string,
  updates: Partial<Omit<HerbalRemedy, 'id' | 'createdAt'>>
): Promise<HerbalRemedy | null> {
  const herbs = await getStoredHerbs();
  const index = herbs.findIndex((herb) => herb.id === id);

  if (index === -1) {
    const baseHerb = (await getAllHerbs()).find((herb) => herb.id === id);
    if (!baseHerb) return null;

    const newOverride: HerbalRemedy = {
      ...baseHerb,
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
      createdAt: baseHerb.createdAt || new Date().toISOString(),
    };
    herbs.push(newOverride);
    await AsyncStorage.setItem(ADMIN_DATA_KEY, JSON.stringify(herbs));
    return newOverride;
  }

  const existingHerb = herbs[index];
  if (!existingHerb) return null;

  const updatedHerb: HerbalRemedy = {
    ...existingHerb,
    ...updates,
    id,
    createdAt: existingHerb.createdAt,
    updatedAt: new Date().toISOString(),
  };
  herbs[index] = updatedHerb;

  await AsyncStorage.setItem(ADMIN_DATA_KEY, JSON.stringify(herbs));
  return updatedHerb;
}

export async function deleteHerb(id: string): Promise<boolean> {
  const herbs = await getStoredHerbs();
  const deletedIds = await getDeletedIds();
  const filtered = herbs.filter((herb) => herb.id !== id);

  const staticIds = new Set((herbalData as unknown as StaticHerb[]).map((item) => item.id));
  const isStaticHerb = staticIds.has(id);
  const removedStored = filtered.length !== herbs.length;
  const markedDeleted = isStaticHerb && !deletedIds.includes(id);

  if (!removedStored && !markedDeleted) return false;

  await AsyncStorage.setItem(ADMIN_DATA_KEY, JSON.stringify(filtered));
  if (markedDeleted) {
    await AsyncStorage.setItem(ADMIN_DELETED_IDS_KEY, JSON.stringify([...deletedIds, id]));
  }
  return true;
}

export async function getCategories(): Promise<string[]> {
  const herbs = await getAllHerbs();
  const categories = new Set(herbs.map((herb) => herb.category));
  return Array.from(categories).sort();
}

// ===== Export/Import =====
export async function exportData(): Promise<string> {
  const herbs = await getAllHerbs();
  return JSON.stringify(herbs, null, 2);
}

export async function importData(jsonString: string): Promise<boolean> {
  try {
    const herbs = JSON.parse(jsonString) as HerbalRemedy[];
    
    // Validate data structure
    if (!Array.isArray(herbs)) return false;
    
    await AsyncStorage.setItem(ADMIN_DATA_KEY, JSON.stringify(herbs));
    return true;
  } catch {
    return false;
  }
}

// ===== Utilities =====
export async function clearAllData(): Promise<void> {
  await AsyncStorage.removeItem(ADMIN_DATA_KEY);
  await AsyncStorage.removeItem(ADMIN_AUTH_KEY);
  await AsyncStorage.removeItem(ADMIN_DELETED_IDS_KEY);
}

export async function getDataStats() {
  const herbs = await getAllHerbs();
  const categories = await getCategories();
  
  return {
    totalHerbs: herbs.length,
    totalCategories: categories.length,
    lastUpdated: herbs.length > 0 
      ? new Date(Math.max(...herbs.map(h => new Date(h.updatedAt).getTime()))).toISOString()
      : null,
  };
}
