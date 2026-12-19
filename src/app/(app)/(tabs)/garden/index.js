import { router } from "expo-router";
import AppText from "../../../../components/AppText";
import Button from "../../../../components/Button";
import PlantCard from "../../../../components/PlantCard";
import ScreenLayout from "../../../../components/ScreenLayout";
import plants from "../../../../data/plants";

const gardenPlants = plants.filter((plant) =>
  ["tomato", "sunflower"].includes(plant.id),
);

export default function GardenScreen() {
  return (
    <ScreenLayout title="My Garden">
      <AppText variant="title">Your growing space 🌿</AppText>
      <AppText>
        Here are a few sample plants. Choose one to explore its details.
      </AppText>
      {gardenPlants.map((plant) => (
        <PlantCard key={plant.id} plant={plant} note="Sample garden plant" />
      ))}
      <Button variant="secondary" onPress={() => router.push("/grow-now")}>
        ✨ Explore Grow Now
      </Button>
    </ScreenLayout>
  );
}
