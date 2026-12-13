import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Memory, RootStackParamList } from "../types";
import { colors, radius } from "../theme";
import MemoryCard from "../components/MemoryCard";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Favorites"
> & {
  memories: Memory[];
};

export default function FavoritesScreen({
  navigation,
  memories,
}: Props) {
  const favorites = memories
    .filter((memory) => memory.isFavorite)
    .sort(
      (a, b) =>
        new Date(b.date).getTime() -
        new Date(a.date).getTime()
    );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color={colors.text}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Favorites</Text>

          <Ionicons
            name="heart"
            size={25}
            color={colors.primary}
          />
        </View>

        <Text style={styles.eyebrow}>
          YOUR PERSONAL COLLECTION
        </Text>

        <Text style={styles.heading}>
          Your special places.
        </Text>

        <Text style={styles.subtitle}>
          Memories worth revisiting.
        </Text>

        <View style={styles.summaryCard}>
          <View style={styles.heartIcon}>
            <Ionicons
              name="heart"
              size={30}
              color={colors.primary}
            />
          </View>

          <View>
            <Text style={styles.number}>
              {favorites.length}
            </Text>
            <Text style={styles.label}>
              Favorite locations
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Saved favorites
        </Text>

        {favorites.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons
              name="heart-outline"
              size={52}
              color={colors.primary}
            />

            <Text style={styles.emptyTitle}>
              No favorites yet
            </Text>

            <Text style={styles.emptyText}>
              Open a saved memory and double-tap its
              location card to add it to your favorites.
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate("Home")}
            >
              <Text style={styles.buttonText}>
                View my memories
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          favorites.map((memory) => (
            <MemoryCard
              key={memory.id}
              memory={memory}
              onPress={() =>
                navigation.navigate("PlaceDetail", {
                  memoryId: memory.id,
                })
              }
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 22,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 35,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "700",
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.8,
    marginBottom: 10,
  },
  heading: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1.2,
  },
  subtitle: {
    color: colors.secondaryText,
    fontSize: 15,
    marginTop: 8,
    marginBottom: 25,
  },
  summaryCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    padding: 22,
    borderRadius: radius.xl,
    backgroundColor: colors.primaryDark,
    marginBottom: 28,
  },
  heartIcon: {
    width: 65,
    height: 65,
    borderRadius: 22,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  number: {
    color: colors.text,
    fontSize: 35,
    fontWeight: "800",
  },
  label: {
    color: colors.primary,
    fontSize: 13,
    marginTop: 3,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
  emptyCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 10,
  },
  emptyText: {
    color: colors.secondaryText,
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
  },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: radius.md,
    marginTop: 22,
  },
  buttonText: {
    color: colors.background,
    fontWeight: "700",
    fontSize: 14,
  },
});