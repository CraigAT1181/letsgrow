import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import AppText from "../../../components/AppText";
import Button from "../../../components/Button";
import PlantCard from "../../../components/PlantCard";
import ScreenLayout from "../../../components/ScreenLayout";
import colors from "../../../constants/colors";
import spacing from "../../../constants/spacing";
import plants from "../../../data/plants";

const categories = [
  "All plants",
  "Fruits",
  "Vegetables",
  "Herbs",
  "Flowers",
  "Trees and shrubs",
  "Wildlife-friendly plants",
];

export default function DiscoverScreen() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All plants");

  const visiblePlants = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return plants.filter((plant) => {
      const matchesQuery = plant.name.toLowerCase().includes(normalizedQuery);
      const matchesCategory =
        selectedCategory === "All plants" ||
        plant.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });
  }, [query, selectedCategory]);

  return (
    <ScreenLayout title="Discover">
      <AppText variant="title">What will you discover? 🔎</AppText>
      <TextInput
        accessibilityLabel="Search sample plants"
        value={query}
        onChangeText={setQuery}
        placeholder="Search plants"
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
        style={styles.search}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        {categories.map((category) => {
          const selected = selectedCategory === category;

          return (
            <Pressable
              key={category}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setSelectedCategory(category)}
              style={[styles.category, selected && styles.categorySelected]}
            >
              <AppText
                variant="caption"
                color={selected ? colors.white : colors.forest}
              >
                {category}
              </AppText>
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={styles.introBox}>
        <AppText variant="bodyStrong">A little plant encyclopedia</AppText>
        <AppText variant="caption" color={colors.textMuted}>
          These sample plants help demonstrate search and plant details.
        </AppText>
      </View>
      {visiblePlants.length ? (
        visiblePlants.map((plant) => <PlantCard key={plant.id} plant={plant} />)
      ) : (
        <AppText color={colors.textMuted}>
          No sample plants match that search yet.
        </AppText>
      )}
      <Button variant="secondary" onPress={() => router.push("/grow-now")}>
        ✨ See Grow Now
      </Button>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  search: {
    minHeight: 52,
    borderRadius: spacing.radiusLarge,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    color: colors.text,
    fontSize: 16,
  },
  categories: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
    paddingRight: spacing.md,
  },
  category: {
    borderRadius: spacing.radiusLarge,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  categorySelected: {
    backgroundColor: colors.forest,
    borderColor: colors.forest,
  },
  introBox: { gap: spacing.xs, paddingVertical: spacing.sm },
});
