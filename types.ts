export enum LocationCategory {
  Nature = "Nature",
  City = "City",
  History = "History",
  Architecture = "Architecture",
  Entertainment = "Entertainment",
  Other = "Other",
}

export interface Memory {
  id: string;
  title: string;
  latitude: number;
  longitude: number;
  category: LocationCategory;
  notes: string;
  date: string;
  isFavorite: boolean;
  wikipediaPageId?: number;
}

export interface Landmark {
  pageId: number;
  title: string;
  latitude: number;
  longitude: number;
  distance: number;
}

export type RootStackParamList = {
  Home: undefined;
  Explore: undefined;
  AddMemory: { landmark?: Landmark } | undefined;
  PlaceDetail: { memoryId: string };
  Favorites: undefined;
};