import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
  Memory,
  LocationCategory,
  RootStackParamList,
} from "../types";
import { colors, radius } from "../theme";
import {
  getCurrentLocation,
  getLocationName,
  Coordinates,
} from "../services/location";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "AddMemory"
> & {
  onAddMemory: (
    memory: Omit<Memory, "id">
  ) => Promise<void>;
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

export default function AddMemoryScreen({
  navigation,
  route,
  onAddMemory,
}: Props) {
  const landmark = route.params?.landmark;

  const [title, setTitle] = useState(landmark?.title || "");

  const [coordinates, setCoordinates] =
    useState<Coordinates | null>(
      landmark
        ? {
            latitude: landmark.latitude,
            longitude: landmark.longitude,
          }
        : null
    );

  const [locationName, setLocationName] = useState(
    landmark?.title || ""
  );

  const [wikipediaPageId, setWikipediaPageId] =
    useState<number | undefined>(landmark?.pageId);

  const [category, setCategory] =
    useState<LocationCategory>(LocationCategory.Other);

  const [notes, setNotes] = useState("");
  const [capturing, setCapturing] = useState(false);
  const [saving, setSaving] = useState(false);

  async function captureLocation() {
    setCapturing(true);

    try {
      const location = await getCurrentLocation();

      const name = await getLocationName(
        location.latitude,
        location.longitude
      );

      setCoordinates(location);
      setLocationName(name);
      setWikipediaPageId(undefined);

      if (!title.trim()) {
        setTitle(name);
      }
    } catch (error) {
      Alert.alert(
        "Location unavailable",
        error instanceof Error
          ? error.message
          : "Unable to capture your location."
      );
    } finally {
      setCapturing(false);
    }
  }

  async function saveMemory() {
    if (!title.trim()) {
      Alert.alert(
        "Missing title",
        "Please enter a title for your memory."
      );
      return;
    }

    if (!coordinates) {
      Alert.alert(
        "Missing location",
        "Please capture your location before saving."
      );
      return;
    }

    setSaving(true);

    try {
      await onAddMemory({
        title: title.trim(),
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
        category,
        notes: notes.trim(),
        date: new Date().toISOString(),
        isFavorite: false,
        wikipediaPageId,
      });

      navigation.popToTop();
    } catch {
      Alert.alert(
        "Unable to save",
        "Your memory could not be saved. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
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

            <Text style={styles.headerTitle}>
              New memory
            </Text>

            <Ionicons
              name="bookmark-outline"
              size={25}
              color={colors.primary}
            />
          </View>

          <Text style={styles.eyebrow}>
            CAPTURE THE MOMENT
          </Text>

          <Text style={styles.heading}>
            Make it memorable.
          </Text>

          <Text style={styles.subtitle}>
            Every location is a new chapter.
          </Text>

          {landmark && (
            <View style={styles.importBanner}>
              <Ionicons
                name="checkmark-circle"
                size={23}
                color={colors.primary}
              />

              <View style={{ flex: 1 }}>
                <Text style={styles.importTitle}>
                  Landmark imported
                </Text>

                <Text style={styles.importText}>
                  Location data received from Explore.
                </Text>
              </View>
            </View>
          )}

          <Text style={styles.label}>
            Location title
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Give this place a name..."
            placeholderTextColor={colors.muted}
            value={title}
            onChangeText={setTitle}
            maxLength={80}
          />

          <Text style={styles.label}>
            Geographical location
          </Text>

          <View style={styles.locationCard}>
            {coordinates ? (
              <>
                <View style={styles.locationHeader}>
                  <View style={styles.locationIcon}>
                    <Ionicons
                      name="location"
                      size={26}
                      color={colors.primary}
                    />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.locationTitle}>
                      {locationName || "Saved location"}
                    </Text>

                    <Text style={styles.capturedText}>
                      Coordinates captured
                    </Text>
                  </View>

                  <Ionicons
                    name="checkmark-circle"
                    size={23}
                    color={colors.success}
                  />
                </View>

                <View style={styles.coordinatesRow}>
                  <View style={styles.coordinateBox}>
                    <Text style={styles.coordinateLabel}>
                      LATITUDE
                    </Text>

                    <Text style={styles.coordinateValue}>
                      {coordinates.latitude.toFixed(5)}
                    </Text>
                  </View>

                  <View style={styles.coordinateBox}>
                    <Text style={styles.coordinateLabel}>
                      LONGITUDE
                    </Text>

                    <Text style={styles.coordinateValue}>
                      {coordinates.longitude.toFixed(5)}
                    </Text>
                  </View>
                </View>
              </>
            ) : (
              <Text style={styles.locationDescription}>
                Capture your current GPS coordinates
                to associate this memory with a place.
              </Text>
            )}

            <TouchableOpacity
              style={[
                styles.captureButton,
                capturing && { opacity: 0.6 },
              ]}
              onPress={captureLocation}
              disabled={capturing || saving}
            >
              {capturing ? (
                <ActivityIndicator color={colors.primary} />
              ) : (
                <>
                  <Ionicons
                    name="locate-outline"
                    size={21}
                    color={colors.primary}
                  />

                  <Text style={styles.captureButtonText}>
                    {coordinates
                      ? "Capture current location again"
                      : "Capture current location"}
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Category</Text>

          <View style={styles.categories}>
            {Object.values(LocationCategory).map((item) => {
              const active = category === item;

              return (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.categoryButton,
                    active && styles.categoryActive,
                  ]}
                  onPress={() => setCategory(item)}
                >
                  <Ionicons
                    name={categoryIcons[item]}
                    size={19}
                    color={
                      active
                        ? colors.primary
                        : colors.secondaryText
                    }
                  />

                  <Text
                    style={[
                      styles.categoryText,
                      active && styles.categoryTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.label}>Personal notes</Text>

          <TextInput
            style={[styles.input, styles.notesInput]}
            placeholder="What made this place memorable?"
            placeholderTextColor={colors.muted}
            value={notes}
            onChangeText={setNotes}
            multiline
            maxLength={1500}
            textAlignVertical="top"
          />

          <Text style={styles.characterCount}>
            {notes.length}/1500
          </Text>

          <View style={styles.dateCard}>
            <Ionicons
              name="calendar-outline"
              size={23}
              color={colors.primary}
            />

            <View>
              <Text style={styles.dateLabel}>
                Memory date
              </Text>

              <Text style={styles.dateValue}>
                {new Date().toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.saveButton,
              (saving || capturing) && { opacity: 0.6 },
            ]}
            onPress={saveMemory}
            disabled={saving || capturing}
          >
            {saving ? (
              <ActivityIndicator color={colors.background} />
            ) : (
              <>
                <Ionicons
                  name="bookmark"
                  size={21}
                  color={colors.background}
                />

                <Text style={styles.saveButtonText}>
                  Save memory
                </Text>
              </>
            )}
          </TouchableOpacity>

          <Text style={styles.footer}>
            Your memories are stored locally on your device.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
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
    marginBottom: 28,
  },
  importBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 15,
    borderRadius: radius.md,
    backgroundColor: colors.primaryDark,
    marginBottom: 24,
  },
  importTitle: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "700",
  },
  importText: {
    color: colors.secondaryText,
    fontSize: 12,
    marginTop: 4,
  },
  label: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 11,
  },
  input: {
    backgroundColor: colors.input,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 16,
    fontSize: 15,
    marginBottom: 25,
  },
  locationCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: 17,
    marginBottom: 25,
  },
  locationDescription: {
    color: colors.secondaryText,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
  },
  locationHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  locationIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
  },
  locationTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
  },
  capturedText: {
    color: colors.success,
    fontSize: 12,
    marginTop: 5,
  },
  coordinatesRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 15,
  },
  coordinateBox: {
    flex: 1,
    backgroundColor: colors.input,
    borderRadius: radius.md,
    padding: 12,
  },
  coordinateLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  coordinateValue: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
    marginTop: 6,
  },
  captureButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.md,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  captureButtonText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "700",
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
    marginBottom: 25,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 13,
    paddingVertical: 12,
  },
  categoryActive: {
    backgroundColor: colors.primaryDark,
    borderColor: colors.primary,
  },
  categoryText: {
    color: colors.secondaryText,
    fontSize: 13,
    fontWeight: "600",
  },
  categoryTextActive: {
    color: colors.primary,
  },
  notesInput: {
    minHeight: 135,
    marginBottom: 7,
  },
  characterCount: {
    color: colors.muted,
    fontSize: 11,
    textAlign: "right",
    marginBottom: 25,
  },
  dateCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    marginBottom: 25,
  },
  dateLabel: {
    color: colors.secondaryText,
    fontSize: 12,
  },
  dateValue: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
    marginTop: 5,
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  saveButtonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: "800",
  },
  footer: {
    color: colors.muted,
    fontSize: 12,
    textAlign: "center",
    lineHeight: 19,
    marginTop: 17,
  },
});