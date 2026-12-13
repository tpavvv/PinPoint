import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  Gesture,
  GestureDetector,
} from "react-native-gesture-handler";
import {
  Memory,
  RootStackParamList,
  LocationCategory,
} from "../types";
import { colors, radius } from "../theme";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "PlaceDetail"
> & {
  memories: Memory[];
  onToggleFavorite: (id: string) => Promise<void>;
  onDeleteMemory: (id: string) => Promise<void>;
};

const categoryIcons: Record<
  LocationCategory,
  keyof typeof Ionicons.glyphMap
> = {
  [LocationCategory.Nature]: "leaf-outline",
  [LocationCategory.City]: "business-outline",
  [LocationCategory.History]: "time-outline",
  [LocationCategory.Architecture]: "home-outline",
  [LocationCategory.Entertainment]: "ticket-outline",
  [LocationCategory.Other]: "location-outline",
};

export default function PlaceDetailScreen({
  navigation,
  route,
  memories,
  onToggleFavorite,
  onDeleteMemory,
}: Props) {
  const memory = memories.find(
    (item) => item.id === route.params.memoryId
  );

  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);

  async function toggleFavorite() {
    if (!memory || busyRef.current) return;

    busyRef.current = true;
    setBusy(true);

    try {
      await onToggleFavorite(memory.id);
    } catch {
      Alert.alert(
        "Unable to update",
        "Please try again."
      );
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .maxDelay(300)
    .runOnJS(true)
    .onEnd((_event, success) => {
      if (success) {
        void toggleFavorite();
      }
    });

  function confirmDelete() {
    if (!memory || busyRef.current) return;

    Alert.alert(
      "Delete memory?",
      "This memory will be permanently removed from your journal.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            if (busyRef.current) return;

            busyRef.current = true;
            setBusy(true);

            try {
              await onDeleteMemory(memory.id);
              navigation.goBack();
            } catch {
              Alert.alert(
                "Unable to delete",
                "Please try again."
              );
            } finally {
              busyRef.current = false;
              setBusy(false);
            }
          },
        },
      ]
    );
  }

  async function openWikipedia() {
    if (!memory?.wikipediaPageId) return;

    try {
      await Linking.openURL(
        `https://en.wikipedia.org/?curid=${memory.wikipediaPageId}`
      );
    } catch {
      Alert.alert(
        "Unable to open Wikipedia",
        "Please try again."
      );
    }
  }

  if (!memory) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFound}>
          <Ionicons
            name="location-outline"
            size={50}
            color={colors.primary}
          />

          <Text style={styles.heading}>
            Memory not found
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.popToTop()}
          >
            <Text style={styles.primaryButtonText}>
              Return home
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color={colors.text}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Memory details
          </Text>

          <TouchableOpacity
            style={styles.headerButton}
            onPress={toggleFavorite}
            disabled={busy}
            accessibilityLabel={
              memory.isFavorite
                ? "Remove from favorites"
                : "Add to favorites"
            }
          >
            <Ionicons
              name={
                memory.isFavorite
                  ? "heart"
                  : "heart-outline"
              }
              size={25}
              color={colors.primary}
            />
          </TouchableOpacity>
        </View>

        <GestureDetector gesture={doubleTap}>
          <View style={styles.heroCard}>
            <View style={styles.outerCircle}>
              <View style={styles.middleCircle}>
                <View style={styles.innerCircle}>
                  <Ionicons
                    name={
                      categoryIcons[memory.category] ||
                      "location-outline"
                    }
                    size={48}
                    color={colors.primary}
                  />
                </View>
              </View>
            </View>

            {busy ? (
              <ActivityIndicator color={colors.primary} />
            ) : (
              <View style={styles.gestureHint}>
                <Ionicons
                  name={
                    memory.isFavorite
                      ? "heart"
                      : "heart-outline"
                  }
                  size={17}
                  color={colors.primary}
                />

                <Text style={styles.gestureText}>
                  {memory.isFavorite
                    ? "Double-tap to unfavorite"
                    : "Double-tap to favorite"}
                </Text>
              </View>
            )}
          </View>
        </GestureDetector>

        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {memory.category.toUpperCase()}
          </Text>
        </View>

        <Text style={styles.heading}>
          {memory.title}
        </Text>

        <View style={styles.dateRow}>
          <Ionicons
            name="calendar-outline"
            size={17}
            color={colors.secondaryText}
          />

          <Text style={styles.dateText}>
            {new Date(memory.date).toLocaleDateString(
              "en-US",
              {
                month: "long",
                day: "numeric",
                year: "numeric",
              }
            )}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Geographical location
        </Text>

        <View style={styles.card}>
          <View style={styles.locationHeader}>
            <Ionicons
              name="location-outline"
              size={23}
              color={colors.primary}
            />

            <Text style={styles.cardTitle}>
              Saved coordinates
            </Text>
          </View>

          <View style={styles.coordinatesRow}>
            <View style={styles.coordinateBox}>
              <Text style={styles.coordinateLabel}>
                LATITUDE
              </Text>

              <Text style={styles.coordinateValue}>
                {memory.latitude.toFixed(5)}
              </Text>
            </View>

            <View style={styles.coordinateBox}>
              <Text style={styles.coordinateLabel}>
                LONGITUDE
              </Text>

              <Text style={styles.coordinateValue}>
                {memory.longitude.toFixed(5)}
              </Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Personal notes
        </Text>

        <View style={styles.card}>
          <Text style={styles.notes}>
            {memory.notes ||
              "No personal notes were added to this memory."}
          </Text>
        </View>

        {memory.wikipediaPageId !== undefined && (
          <TouchableOpacity
            style={styles.wikipediaButton}
            onPress={openWikipedia}
          >
            <Ionicons
              name="book-outline"
              size={24}
              color={colors.primary}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>
                Explore this landmark
              </Text>

              <Text style={styles.wikipediaSubtitle}>
                Read more on Wikipedia
              </Text>
            </View>

            <Ionicons
              name="open-outline"
              size={20}
              color={colors.primary}
            />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={confirmDelete}
          disabled={busy}
        >
          <Ionicons
            name="trash-outline"
            size={20}
            color={colors.danger}
          />

          <Text style={styles.deleteText}>
            Delete memory
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          Every place has a story.
        </Text>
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
    marginBottom: 25,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "700",
  },
  heroCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    padding: 24,
    marginBottom: 25,
  },
  outerCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  middleCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
  },
  innerCircle: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
  },
  gestureHint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.primaryDark,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: radius.full,
  },
  gestureText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "600",
  },
  categoryBadge: {
    alignSelf: "flex-start",
    backgroundColor: colors.primaryDark,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginBottom: 12,
  },
  categoryText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  heading: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -1.2,
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    marginBottom: 30,
  },
  dateText: {
    color: colors.secondaryText,
    fontSize: 14,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: "700",
    marginBottom: 13,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    marginBottom: 25,
  },
  locationHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 17,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
  },
  coordinatesRow: {
    flexDirection: "row",
    gap: 10,
  },
  coordinateBox: {
    flex: 1,
    backgroundColor: colors.input,
    padding: 13,
    borderRadius: radius.md,
  },
  coordinateLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  coordinateValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "600",
    marginTop: 7,
  },
  notes: {
    color: colors.secondaryText,
    fontSize: 15,
    lineHeight: 25,
  },
  wikipediaButton: {
    backgroundColor: colors.primaryDark,
    borderRadius: radius.lg,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    marginBottom: 25,
  },
  wikipediaSubtitle: {
    color: colors.primary,
    fontSize: 12,
    marginTop: 5,
  },
  deleteButton: {
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: radius.md,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  deleteText: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: "700",
  },
  footer: {
    color: colors.muted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 25,
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
    gap: 20,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: 25,
    paddingVertical: 15,
  },
  primaryButtonText: {
    color: colors.background,
    fontWeight: "700",
  },
});