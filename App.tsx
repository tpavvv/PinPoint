import React, {
  useEffect,
  useState,
  useRef,
} from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import {
  NavigationContainer,
  DarkTheme,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./screens/HomeScreen";
import ExploreScreen from "./screens/ExploreScreen";
import AddMemoryScreen from "./screens/AddMemoryScreen";
import PlaceDetailScreen from "./screens/PlaceDetailScreen";
import FavoritesScreen from "./screens/FavoritesScreen";

import { Memory, RootStackParamList } from "./types";
import { colors, radius } from "./theme";
import {
  loadMemories,
  saveMemories,
} from "./services/storage";

const Stack =
  createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.card,
    text: colors.text,
    border: colors.border,
    notification: colors.primary,
  },
};

export default function App() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const memoriesRef = useRef<Memory[]>([]);
  const writeQueue = useRef<Promise<void>>(Promise.resolve());

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  async function initializeApp() {
    setLoading(true);
    setLoadError(false);

    try {
      const savedMemories = await loadMemories();

      memoriesRef.current = savedMemories;
      setMemories(savedMemories);
    } catch (error) {
      console.error("Initialization error:", error);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void initializeApp();
  }, []);

  function updateMemories(
    update: (current: Memory[]) => Memory[]
  ): Promise<void> {
    const operation = writeQueue.current.then(async () => {
      const updated = update(memoriesRef.current);

      await saveMemories(updated);

      memoriesRef.current = updated;
      setMemories(updated);
    });

    writeQueue.current = operation.catch(() => {});

    return operation;
  }

  async function addMemory(
    memory: Omit<Memory, "id">
  ): Promise<void> {
    const newMemory: Memory = {
      ...memory,
      id:
        Date.now().toString() +
        "-" +
        Math.random().toString(36).slice(2, 9),
    };

    await updateMemories((current) => [
      newMemory,
      ...current,
    ]);
  }

  async function toggleFavorite(
    id: string
  ): Promise<void> {
    await updateMemories((current) =>
      current.map((memory) =>
        memory.id === id
          ? {
              ...memory,
              isFavorite: !memory.isFavorite,
            }
          : memory
      )
    );
  }

  async function deleteMemory(
    id: string
  ): Promise<void> {
    await updateMemories((current) =>
      current.filter((memory) => memory.id !== id)
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" />

        {loading ? (
          <View style={styles.loadingContainer}>
            <View style={styles.logo}>
              <Ionicons
                name="location"
                size={48}
                color={colors.primary}
              />
            </View>

            <Text style={styles.brand}>PinPoint</Text>

            <Text style={styles.tagline}>
              Every place has a story.
            </Text>

            <ActivityIndicator
              size="large"
              color={colors.primary}
              style={{ marginTop: 30 }}
            />
          </View>
        ) : loadError ? (
          <View style={styles.loadingContainer}>
            <Ionicons
              name="alert-circle-outline"
              size={55}
              color={colors.danger}
            />

            <Text style={styles.errorTitle}>
              Unable to load memories
            </Text>

            <Text style={styles.tagline}>
              Please try loading your journal again.
            </Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={initializeApp}
            >
              <Text style={styles.retryText}>
                Try again
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <NavigationContainer theme={navigationTheme}>
            <Stack.Navigator
              initialRouteName="Home"
              screenOptions={{
                headerShown: false,
                contentStyle: {
                  backgroundColor: colors.background,
                },
                animation: "slide_from_right",
              }}
            >
              <Stack.Screen name="Home">
                {(props) => (
                  <HomeScreen
                    {...props}
                    memories={memories}
                  />
                )}
              </Stack.Screen>

              <Stack.Screen
                name="Explore"
                component={ExploreScreen}
              />

              <Stack.Screen name="AddMemory">
                {(props) => (
                  <AddMemoryScreen
                    {...props}
                    onAddMemory={addMemory}
                  />
                )}
              </Stack.Screen>

              <Stack.Screen name="PlaceDetail">
                {(props) => (
                  <PlaceDetailScreen
                    {...props}
                    memories={memories}
                    onToggleFavorite={toggleFavorite}
                    onDeleteMemory={deleteMemory}
                  />
                )}
              </Stack.Screen>

              <Stack.Screen name="Favorites">
                {(props) => (
                  <FavoritesScreen
                    {...props}
                    memories={memories}
                  />
                )}
              </Stack.Screen>
            </Stack.Navigator>
          </NavigationContainer>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
  },
  logo: {
    width: 95,
    height: 95,
    borderRadius: 28,
    backgroundColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  brand: {
    color: colors.text,
    fontSize: 38,
    fontWeight: "800",
    letterSpacing: -1.5,
  },
  tagline: {
    color: colors.secondaryText,
    fontSize: 15,
    marginTop: 10,
    textAlign: "center",
  },
  errorTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "700",
    marginTop: 20,
    textAlign: "center",
  },
  retryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: 25,
    paddingVertical: 15,
    marginTop: 25,
  },
  retryText: {
    color: colors.background,
    fontWeight: "700",
  },
});