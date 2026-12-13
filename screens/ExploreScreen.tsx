import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Landmark, RootStackParamList } from "../types";
import { colors, radius } from "../theme";
import { getCurrentLocation } from "../services/location";
import {
  getNearbyLandmarks,
  getLandmarkDescription,
  formatDistance,
} from "../services/wikipedia";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "Explore"
>;

export default function ExploreScreen({ navigation }: Props) {
  const [landmarks, setLandmarks] = useState<Landmark[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selected, setSelected] = useState<Landmark | null>(null);
  const [description, setDescription] = useState("");
  const [descriptionLoading, setDescriptionLoading] =
    useState(false);

  async function findNearbyPlaces() {
    setLoading(true);
    setSelected(null);
    setDescription("");

    try {
      const location = await getCurrentLocation();

      const results = await getNearbyLandmarks(
        location.latitude,
        location.longitude
      );

      setLandmarks(results);
      setSearched(true);
    } catch (error) {
      Alert.alert(
        "Unable to explore",
        error instanceof Error
          ? error.message
          : "Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function selectLandmark(landmark: Landmark) {
    setSelected(landmark);
    setDescription("");
    setDescriptionLoading(true);

    try {
      const result = await getLandmarkDescription(
        landmark.pageId
      );

      setDescription(result);
    } catch {
      setDescription(
        "Additional information is currently unavailable."
      );
    } finally {
      setDescriptionLoading(false);
    }
  }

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

          <Text style={styles.headerTitle}>Explore</Text>

          <Ionicons
            name="compass-outline"
            size={27}
            color={colors.primary}
          />
        </View>

        <Text style={styles.eyebrow}>
          DISCOVER YOUR SURROUNDINGS
        </Text>

        <Text style={styles.heading}>Discover nearby.</Text>

        <Text style={styles.subtitle}>
          There's more around you than you think.
        </Text>

        <View style={styles.discoveryCard}>
          <View style={styles.radarOuter}>
            <View style={styles.radarMiddle}>
              <View style={styles.radarInner}>
                <Ionicons
                  name="navigate"
                  size={36}
                  color={colors.primary}
                />
              </View>
            </View>
          </View>

          <Text style={styles.cardTitle}>
            Explore your surroundings
          </Text>

          <Text style={styles.cardDescription}>
            Discover landmarks within 3.1 miles of
            your current location.
          </Text>

          <TouchableOpacity
            style={[
              styles.primaryButton,
              loading && { opacity: 0.6 },
            ]}
            onPress={findNearbyPlaces}
            disabled={loading || descriptionLoading}
          >
            {loading ? (
              <ActivityIndicator color={colors.background} />
            ) : (
              <>
                <Ionicons
                  name="locate-outline"
                  size={21}
                  color={colors.background}
                />
                <Text style={styles.primaryButtonText}>
                  {searched
                    ? "Refresh nearby places"
                    : "Find nearby places"}
                </Text>
              </>
            )}
          </TouchableOpacity>

          <Text style={styles.privacyText}>
            Your location is sent to Wikipedia when
            you request nearby results.
          </Text>
        </View>

        {selected && (
          <View style={styles.detailCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Selected landmark
              </Text>

              <TouchableOpacity
                disabled={descriptionLoading}
                onPress={() => setSelected(null)}
              >
                <Ionicons
                  name="close-circle-outline"
                  size={25}
                  color={colors.secondaryText}
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.landmarkHeading}>
              {selected.title}
            </Text>

            <Text style={styles.distance}>
              {formatDistance(selected.distance)} away
            </Text>

            {descriptionLoading ? (
              <ActivityIndicator
                color={colors.primary}
                style={{ marginVertical: 20 }}
              />
            ) : (
              <Text style={styles.description}>
                {description}
              </Text>
            )}

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() =>
                navigation.navigate("AddMemory", {
                  landmark: selected,
                })
              }
            >
              <Ionicons
                name="bookmark-outline"
                size={20}
                color={colors.background}
              />

              <Text style={styles.primaryButtonText}>
                Create memory here
              </Text>
            </TouchableOpacity>

            <Text style={styles.attribution}>
              Information from Wikipedia (CC BY-SA).
            </Text>
          </View>
        )}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Nearby landmarks
          </Text>

          <Text style={styles.resultCount}>
            {landmarks.length} results
          </Text>
        </View>

        {!searched && !loading && (
          <View style={styles.emptyCard}>
            <Ionicons
              name="map-outline"
              size={40}
              color={colors.primary}
            />

            <Text style={styles.emptyText}>
              Start exploring to discover interesting
              places around you.
            </Text>
          </View>
        )}

        {searched && landmarks.length === 0 && !loading && (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              No nearby landmarks were found.
              Try again from another location.
            </Text>
          </View>
        )}

        {landmarks.map((landmark) => (
          <TouchableOpacity
            key={landmark.pageId}
            style={styles.landmarkCard}
            disabled={loading || descriptionLoading}
            onPress={() => selectLandmark(landmark)}
            activeOpacity={0.75}
          >
            <View style={styles.landmarkIcon}>
              <Ionicons
                name="location-outline"
                size={26}
                color={colors.primary}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.landmarkTitle}>
                {landmark.title}
              </Text>

              <Text style={styles.landmarkSubtitle}>
                {formatDistance(landmark.distance)}
                {" · Wikipedia"}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.muted}
            />
          </TouchableOpacity>
        ))}

        <Text style={styles.footer}>
          Powered by Wikipedia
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
    marginBottom: 25,
  },
  discoveryCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: 22,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 28,
  },
  radarOuter: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  radarMiddle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
  },
  radarInner: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: "700",
    textAlign: "center",
  },
  cardDescription: {
    color: colors.secondaryText,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
    marginTop: 9,
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: 15,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  primaryButtonText: {
    color: colors.background,
    fontSize: 14,
    fontWeight: "700",
  },
  privacyText: {
    color: colors.secondaryText,
    fontSize: 11,
    lineHeight: 17,
    textAlign: "center",
    marginTop: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: "700",
  },
  resultCount: {
    color: colors.secondaryText,
    fontSize: 12,
  },
  landmarkCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  landmarkIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
  },
  landmarkTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
  },
  landmarkSubtitle: {
    color: colors.secondaryText,
    fontSize: 12,
    marginTop: 5,
  },
  emptyCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 25,
    alignItems: "center",
    gap: 15,
  },
  emptyText: {
    color: colors.secondaryText,
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
  },
  detailCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.primaryDark,
    padding: 20,
    marginBottom: 28,
  },
  landmarkHeading: {
    color: colors.text,
    fontSize: 25,
    fontWeight: "800",
  },
  distance: {
    color: colors.primary,
    fontSize: 13,
    marginTop: 6,
  },
  description: {
    color: colors.secondaryText,
    fontSize: 14,
    lineHeight: 23,
    marginVertical: 18,
  },
  attribution: {
    color: colors.secondaryText,
    fontSize: 11,
    marginTop: 12,
    textAlign: "center",
  },
  footer: {
    color: colors.muted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 25,
  },
});