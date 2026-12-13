import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Memory, LocationCategory } from "../types";
import { colors, radius } from "../theme";

interface Props {
  memory: Memory;
  onPress: () => void;
}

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

export default function MemoryCard({ memory, onPress }: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={categoryIcons[memory.category] || "location-outline"}
          size={25}
          color={colors.primary}
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {memory.title}
        </Text>

        <Text style={styles.subtitle}>
          {memory.category} ·{" "}
          {new Date(memory.date).toLocaleDateString()}
        </Text>

        {memory.notes ? (
          <Text style={styles.notes} numberOfLines={1}>
            {memory.notes}
          </Text>
        ) : null}
      </View>

      {memory.isFavorite && (
        <Ionicons
          name="heart"
          size={19}
          color={colors.primary}
        />
      )}

      <Ionicons
        name="chevron-forward"
        size={18}
        color={colors.muted}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.primaryDark,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 5,
  },
  subtitle: {
    color: colors.secondaryText,
    fontSize: 12,
  },
  notes: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 5,
  },
});