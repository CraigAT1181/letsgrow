// These choices are data only; a future setup flow will calculate an
// approximate date from the selected answer without changing the saved answer.
export const startingDateAnswers = [
  { id: 'today', label: 'Today', daysAgo: 0, precision: 'day' },
  {
    id: 'about_one_week_ago',
    label: 'About a week ago',
    daysAgo: 7,
    precision: 'approximate',
  },
  {
    id: 'about_two_weeks_ago',
    label: 'About two weeks ago',
    daysAgo: 14,
    precision: 'approximate',
  },
  { id: 'unknown', label: "I'm not sure", daysAgo: null, precision: 'unknown' },
];

const growingGuides = [
  {
    id: 'tomato-guide',
    plantId: 'tomato',
    reviewStatus: 'draft_unverified',
    reviewNote:
      'Illustrative structure only. Growing guidance and timing have not been verified.',
    startingForms: [
      { id: 'seed', label: 'Seed', initialStageId: 'sowing' },
      { id: 'seedling', label: 'Seedling', initialStageId: 'seedling' },
      {
        id: 'young-plant',
        label: 'Young plant',
        initialStageId: 'growing-leaves-stems',
      },
    ],
    locations: [
      { id: 'indoors', label: 'Indoors' },
      { id: 'greenhouse', label: 'In a greenhouse' },
      { id: 'outdoors', label: 'Outside' },
    ],
    stages: [
      { id: 'sowing', label: 'Sowing', order: 1 },
      { id: 'germination', label: 'Germination', order: 2 },
      { id: 'seedling', label: 'Seedling', order: 3 },
      { id: 'growing-leaves-stems', label: 'Growing leaves and stems', order: 4 },
      { id: 'flowering', label: 'Flowering', order: 5 },
      { id: 'fruit-development', label: 'Growing tomatoes', order: 6 },
      { id: 'ready-to-harvest', label: 'Ready to pick', order: 7 },
    ],
    taskTemplateIds: [
      'tomato-check-soil',
      'tomato-look-for-flowers',
      'tomato-learn-about-bees',
    ],
    observationPromptIds: ['tomato-flowers'],
    seasonalWindowIds: [],
  },
  {
    id: 'potato-guide',
    plantId: 'potato',
    reviewStatus: 'draft_unverified',
    reviewNote:
      'Illustrative structure only. Growing guidance and timing have not been verified.',
    startingForms: [
      { id: 'seed-tuber', label: 'Seed potato', initialStageId: 'seed-tuber' },
      {
        id: 'sprouted-tuber',
        label: 'Sprouted potato',
        initialStageId: 'sprouting',
      },
      {
        id: 'young-plant',
        label: 'Young plant',
        initialStageId: 'shoots',
      },
    ],
    locations: [
      { id: 'outdoors', label: 'Outside' },
      { id: 'greenhouse', label: 'In a greenhouse' },
    ],
    stages: [
      { id: 'seed-tuber', label: 'Getting started', order: 1 },
      { id: 'sprouting', label: 'Sprouting', order: 2 },
      { id: 'shoots', label: 'Green shoots', order: 3 },
      { id: 'leafy-growth', label: 'Growing leaves and stems', order: 4 },
      { id: 'flowering', label: 'Flowering', order: 5 },
      { id: 'tuber-development', label: 'Growing potatoes underground', order: 6 },
      { id: 'ready-to-harvest', label: 'Ready to harvest', order: 7 },
    ],
    taskTemplateIds: [
      'potato-check-growing-space',
      'potato-look-for-shoots',
      'potato-learn-underground-growth',
    ],
    observationPromptIds: ['potato-shoots'],
    seasonalWindowIds: [],
  },
];

export const taskTemplates = [
  {
    id: 'tomato-check-soil',
    guideId: 'tomato-guide',
    kind: 'do',
    title: 'Check whether your plant needs a drink',
    stageIds: ['seedling', 'growing-leaves-stems', 'flowering', 'fruit-development'],
    locationIds: ['indoors', 'greenhouse', 'outdoors'],
    trigger: { type: 'stage_reached' },
  },
  {
    id: 'tomato-look-for-flowers',
    guideId: 'tomato-guide',
    kind: 'look',
    title: 'Look for flowers',
    stageIds: ['growing-leaves-stems', 'flowering'],
    locationIds: ['indoors', 'greenhouse', 'outdoors'],
    observationPromptId: 'tomato-flowers',
    trigger: { type: 'stage_estimated' },
  },
  {
    id: 'tomato-learn-about-bees',
    guideId: 'tomato-guide',
    kind: 'learn',
    title: 'Find out how bees visit flowers',
    stageIds: ['flowering'],
    locationIds: ['indoors', 'greenhouse', 'outdoors'],
    trigger: { type: 'stage_reached' },
  },
  {
    id: 'potato-check-growing-space',
    guideId: 'potato-guide',
    kind: 'do',
    title: 'Check that your plant has room to grow',
    stageIds: ['shoots', 'leafy-growth'],
    locationIds: ['outdoors', 'greenhouse'],
    trigger: { type: 'stage_reached' },
  },
  {
    id: 'potato-look-for-shoots',
    guideId: 'potato-guide',
    kind: 'look',
    title: 'Look for green shoots',
    stageIds: ['sprouting', 'shoots'],
    locationIds: ['outdoors', 'greenhouse'],
    observationPromptId: 'potato-shoots',
    trigger: { type: 'stage_estimated' },
  },
  {
    id: 'potato-learn-underground-growth',
    guideId: 'potato-guide',
    kind: 'learn',
    title: 'Find out how potatoes grow underground',
    stageIds: ['leafy-growth', 'tuber-development'],
    locationIds: ['outdoors', 'greenhouse'],
    trigger: { type: 'stage_reached' },
  },
];

export const observationPrompts = [
  {
    id: 'tomato-flowers',
    guideId: 'tomato-guide',
    question: 'Can you see any flowers?',
    responseOptions: [
      { id: 'yes', label: 'Yes' },
      { id: 'no', label: 'No' },
    ],
    relevantStageIds: ['growing-leaves-stems', 'flowering'],
    stageEvidence: {
      responseId: 'yes',
      stageId: 'flowering',
      effect: 'candidate_evidence',
    },
    repeatRule: {
      afterResponseId: 'no',
      afterDays: 7,
      stopAfterResponseId: 'yes',
      noResponseStageEffect: 'no_regression',
      status: 'illustrative_unverified',
    },
  },
  {
    id: 'potato-shoots',
    guideId: 'potato-guide',
    question: 'Can you see any green shoots?',
    responseOptions: [
      { id: 'yes', label: 'Yes' },
      { id: 'no', label: 'No' },
    ],
    relevantStageIds: ['sprouting', 'shoots'],
    stageEvidence: {
      responseId: 'yes',
      stageId: 'shoots',
      effect: 'candidate_evidence',
    },
    repeatRule: {
      afterResponseId: 'no',
      afterDays: 5,
      stopAfterResponseId: 'yes',
      noResponseStageEffect: 'no_regression',
      status: 'illustrative_unverified',
    },
  },
];

export function getGrowingGuideById(guideId) {
  return growingGuides.find((guide) => guide.id === guideId) || null;
}

export function getGrowingGuideForPlant(plant) {
  if (!plant?.growingGuideId) return null;
  return getGrowingGuideById(plant.growingGuideId);
}

export default growingGuides;
