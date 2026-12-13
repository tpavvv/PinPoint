import AsyncStorage from "@react-native-async-storage/async-storage";
import { Memory } from "../types";

const STORAGE_KEY = "@pinpoint_memories";

export async function loadMemories(): Promise<Memory[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  if (data === null) {
    return [];
  }

  return JSON.parse(data);
}

export async function saveMemories(
  memories: Memory[]
): Promise<void> {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(memories)
  );
}