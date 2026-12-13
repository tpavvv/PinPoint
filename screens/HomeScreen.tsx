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
  "Home"
> & {
  memories: Memory[];
};

export default function HomeScreen({
  navigation,
  memories,
}: Props) {
  const favorites = memories.filter(
    (memory) => memory.isFavorite
  );

  const sortedMemories = [...memories].sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime()
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.logo}>
              <Ionicons
                name="location"
                size={26}
                color={colors.primary}
              />
            </View>

            <Text style={styles.brandName}>PinPoint</Text>
          </View>

          <TouchableOpacity
            style={styles.addIcon}
            onPress={() => navigation.navigate("AddMemory")}
          >
            <Ionicons
              name="add"
              size={28}
              color={colors.primary}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.eyebrow}>
          YOUR PERSONAL LOCATION JOURNAL
        </Text>

        <Text style={styles.heading}>Your journey.</Text>

        <Text style={styles.subtitle}>
          Every place has a story.
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons
              name="map-outline"
              size={24}
              color={colors.primary}
            />
            <Text style={styles.statNumber}>
              {memories.length}
            </Text>
            <Text style={styles.statLabel}>Saved places</Text>
          </View>

          <TouchableOpacity
            style={styles.statCard}
            onPress={() => navigation.navigate("Favorites")}
            activeOpacity={0.8}
          >
            <Ionicons
              name="heart-outline"
              size={24}
              color={colors.primary}
            />
            <Text style={styles.statNumber}>
              {favorites.length}
            </Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.exploreCard}
          onPress={() => navigation.navigate("Explore")}
          activeOpacity={0.8}
        >
          <View style={styles.exploreIcon}>
            <Ionicons
              name="compass-outline"
              size={32}
              color={colors.primary}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.exploreTitle}>
              Discover nearby
            </Text>
            <Text style={styles.exploreSubtitle}>
              Explore the world around you.
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={22}
            color={colors.primary}
          />
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Your memories
          </Text>
          <Text style={styles.count}>
            {memories.length} saved
          </Text>
        </View>

        {sortedMemories.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="location-outline"
                size={38}
                color={colors.primary}
              />
            </View>

            <Text style={styles.emptyTitle}>
              Your story starts here
            </Text>

            <Text style={styles.emptyText}>
              Capture your first location and start
              building a collection of meaningful places.
            </Text>

            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() =>
                navigation.navigate("AddMemory")
              }
            >
              <Text style={styles.emptyButtonText}>
                Create first memory
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          sortedMemories.map((memory) => (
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

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons
            name="home"
            size={23}
            color={colors.primary}
          />
          <Text style={styles.activeNavText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Explore")}
        >
          <Ionicons
            name="compass-outline"
            size={25}
            color={colors.secondaryText}
          />
          <Text style={styles.navText}>Explore</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("AddMemory")}
        >
          <View style={styles.centerButton}>
            <Ionicons
              name="add"
              size={30}
              color={colors.background}
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Favorites")}
        >
          <Ionicons
            name="heart-outline"
            size={24}
            color={colors.secondaryText}
          />
          <Text style={styles.navText}>Favorites</Text>
        </TouchableOpacity>
      </View>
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
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 36,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logo: {
    width: 44,
    height: 44,
    backgroundColor: colors.primaryDark,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    color: colors.text,
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  addIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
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
    fontSize: 38,
    fontWeight: "800",
    letterSpacing: -1.5,
  },
  subtitle: {
    color: colors.secondaryText,
    fontSize: 16,
    marginTop: 7,
    marginBottom: 26,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 19,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statNumber: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "800",
    marginTop: 15,
  },
  statLabel: {
    color: colors.secondaryText,
    fontSize: 13,
    marginTop: 3,
  },
  exploreCard: {
    backgroundColor: colors.primaryDark,
    borderRadius: radius.lg,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    marginBottom: 30,
  },
  exploreIcon: {
    width: 48,
    alignItems: "center",
  },
  exploreTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  exploreSubtitle: {
    color: colors.primary,
    fontSize: 12,
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
  },
  count: {
    color: colors.secondaryText,
    fontSize: 12,
  },
  emptyCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyIcon: {
    backgroundColor: colors.primaryDark,
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: "700",
    marginBottom: 9,
    textAlign: "center",
  },
  emptyText: {
    color: colors.secondaryText,
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
  },
  emptyButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingHorizontal: 22,
    paddingVertical: 14,
    marginTop: 20,
  },
  emptyButtonText: {
    color: colors.background,
    fontWeight: "700",
    fontSize: 14,
  },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: colors.card,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 65,
    gap: 5,
  },
  navText: {
    color: colors.secondaryText,
    fontSize: 11,
  },
  activeNavText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  centerButton: {
    backgroundColor: colors.primary,
    width: 49,
    height: 49,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
});