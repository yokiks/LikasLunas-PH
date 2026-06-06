import { getAllHerbs, HerbalRemedy } from './adminStorage';
import { herbImages } from './herbImages';

export type CatalogHerb = HerbalRemedy & {
  image?: any;
};

export async function getCatalogHerbs(): Promise<CatalogHerb[]> {
  const herbs = await getAllHerbs();

  return herbs.map((herb) => {
    const localImage = herbImages[herb.id];

    if (herb.imageBase64) {
      return {
        ...herb,
        image: { uri: `data:image/jpeg;base64,${herb.imageBase64}` },
      };
    }

    return {
      ...herb,
      image: localImage ?? (herb as any).image,
    };
  });
}
