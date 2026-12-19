const plants = [
  {
    id: 'sunflower',
    name: 'Sunflower',
    emoji: '🌻',
    category: 'Flowers',
    description: 'A bright flower that can grow taller than you.',
    sampleNote: 'Sample plant for exploring the LetsGrow screens.',
  },
  {
    id: 'tomato',
    name: 'Tomato',
    emoji: '🍅',
    category: 'Vegetables',
    description: 'A popular garden plant with colourful fruits.',
    sampleNote: 'Sample plant for exploring the LetsGrow screens.',
  },
  {
    id: 'mint',
    name: 'Mint',
    emoji: '🌿',
    category: 'Herbs',
    description: 'A leafy herb with a fresh smell.',
    sampleNote: 'Sample plant for exploring the LetsGrow screens.',
  },
];

export function getPlantById(plantId) {
  return plants.find((plant) => plant.id === plantId);
}

export default plants;
