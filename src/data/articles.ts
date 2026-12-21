import type { Article, NutritionTopic } from '../types';

export const NUTRITION_TOPICS: NutritionTopic[] = [
  'All',
  'Vitamin B12',
  'Protein',
  'Iron',
  'Calcium',
  'Vitamin D',
  'Omega-3',
  'Zinc',
  'Iodine',
  'Vegan meal planning',
  'Sports nutrition',
];

export const DEMO_ARTICLES: Article[] = [
  {
    id: 'art-b12',
    slug: 'vitamin-b12-essential-guide',
    title: 'Vitamin B12 on a Plant-Based Diet: Practical Guidance',
    subtitle: 'Why reliable fortified foods or supplements matter for nervous system health and red blood cell formation.',
    topic: 'Vitamin B12',
    readTime: '6 min read',
    updatedAt: 'December 2026',
    featured: true,
    image: '/images/nutrition-editorial.jpg',
    summary:
      'Vitamin B12 is not reliably produced by plants. Public health and dietetic bodies consistently recommend that people following vegan diets obtain B12 from fortified foods or a regular supplement.',
    keyTakeaways: [
      'Unfortified plant foods (including spirulina, tempeh, and sea vegetables) are not reliable sources of active vitamin B12.',
      'Fortified plant milks, fortified nutritional yeast, and cyanocobalamin/methylcobalamin supplements provide dependable intake.',
      'Because B12 is stored in the liver, deficiency symptoms can develop slowly over months or years.',
      'Routine blood work (serum B12, optionally MMA or holotranscobalamin) can be discussed with a qualified clinician.',
    ],
    sections: [
      {
        heading: 'Why B12 Requires Intentional Planning',
        paragraphs: [
          'Vitamin B12 (cobalamin) supports DNA synthesis, normal neurological function, and red blood cell production. It is synthesized by microorganisms, which is why neither plants nor animals create it themselves.',
          'For anyone following an exclusively plant-based diet, relying solely on whole unfortified produce will not meet long-term physiological needs. Fortunately, dependable fortified foods and supplements make maintaining healthy status straightforward.',
        ],
      },
      {
        heading: 'Common Evidence-Based Approaches',
        paragraphs: [
          'Health organizations such as the NIH Office of Dietary Supplements and major dietetic associations describe two practical strategies for healthy adults: consuming multiple servings of B12-fortified foods daily, or taking a consistent supplement dose.',
        ],
        table: {
          caption: 'Illustrative B12 Sources Overview (Educational Reference)',
          headers: ['Source', 'Reliability', 'Practical Note'],
          rows: [
            ['Fortified plant milk', 'Reliable if labeled', 'Check nutrition panel for mcg per serving'],
            ['Fortified nutritional yeast', 'Reliable if labeled', 'Not all brands fortify—always verify the label'],
            ['Cyanocobalamin supplement', 'High reliability', 'Most extensively studied, shelf-stable form'],
            ['Seaweed / fermented soy', 'Not reliable', 'May contain inactive B12 analogues'],
          ],
        },
      },
      {
        heading: 'When to Check With a Healthcare Professional',
        paragraphs: [
          'Individual absorption varies with age, digestive health, and certain medications. Adults over 50, pregnant or lactating individuals, and anyone with gastrointestinal conditions should consult a physician or registered dietitian for tailored dosing and lab monitoring.',
        ],
      },
    ],
    references: [
      {
        title: 'Vitamin B12 — Fact Sheet for Health Professionals',
        source: 'NIH Office of Dietary Supplements',
        year: '2024',
        url: 'https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/',
      },
      {
        title: 'Vegan Diet Overview & Key Nutrients',
        source: 'NHS Eat Well',
        year: '2024',
        url: 'https://www.nhs.uk/live-well/eat-well/how-to-eat-a-balanced-diet/the-vegan-diet/',
      },
    ],
    relatedIds: ['art-iron', 'art-vitd', 'art-meal'],
  },
  {
    id: 'art-protein',
    slug: 'plant-based-protein-complete-overview',
    title: 'Plant Protein Quality, Lysine & Daily Distribution',
    subtitle: 'How legumes, soy foods, grains, and seeds easily meet adult protein needs across a varied menu.',
    topic: 'Protein',
    readTime: '7 min read',
    updatedAt: 'December 2026',
    image: '/images/shop-groceries.jpg',
    summary:
      'Varied vegan diets that meet calorie needs comfortably supply all essential amino acids. Paying gentle attention to lysine-rich foods such as lentils, tofu, tempeh, and edamame rounds out daily intake.',
    keyTakeaways: [
      'You do not need to combine specific proteins within the exact same meal; eating diverse plant foods over the course of a day provides all essential amino acids.',
      'Soy foods (tofu, tempeh, edamame) and legumes (dal, chickpeas, rajma) offer rich amounts of lysine.',
      'Spreading protein across breakfast, lunch, and dinner supports satiety and muscle maintenance.',
    ],
    sections: [
      {
        heading: 'Beyond the "Complete Protein" Myth',
        paragraphs: [
          'All whole plant foods contain every essential amino acid in varying proportions. Grains tend to be lower in lysine while legumes are rich in lysine and slightly lower in methionine.',
          'Traditional Indian combinations—dal with rice, hummus with whole-wheat flatbread, or sprouts with millets—naturally balance amino acid profiles without requiring complex tracking.',
        ],
      },
      {
        heading: 'Everyday High-Protein Plant Staples',
        paragraphs: [
          'Including one generous serving of legumes, tofu, tempeh, or textured soy chunks at main meals makes hitting daily targets simple for most adults.',
        ],
        table: {
          caption: 'Approximate Protein Content of Common Plant Foods',
          headers: ['Food (cooked / ready)', 'Typical Portion', 'Approx. Protein'],
          rows: [
            ['Firm tofu', '100 g', '12–15 g'],
            ['Tempeh', '100 g', '18–20 g'],
            ['Cooked lentils (dal)', '1 cup (~200 g)', '16–18 g'],
            ['Cooked chickpeas (chole)', '1 cup (~165 g)', '14–15 g'],
            ['Hemp seeds', '3 tbsp (~30 g)', '9–10 g'],
          ],
        },
      },
    ],
    references: [
      {
        title: 'Protein and Amino Acids — Dietary Reference Intakes',
        source: 'National Academies of Sciences',
        url: 'https://nap.nationalacademies.org/',
      },
      {
        title: 'The Nutrition Source: Protein',
        source: 'Harvard T.H. Chan School of Public Health',
        url: 'https://nutritionsource.hsph.harvard.edu/what-should-you-eat/protein/',
      },
    ],
    relatedIds: ['art-sports', 'art-iron', 'art-zinc'],
  },
  {
    id: 'art-iron',
    slug: 'iron-absorption-plant-foods',
    title: 'Non-Heme Iron: Pairing Plant Foods for Better Absorption',
    subtitle: 'Understanding how vitamin C enhances iron uptake from lentils, leafy greens, and seeds.',
    topic: 'Iron',
    readTime: '5 min read',
    updatedAt: 'November 2026',
    image: '/images/hero-editorial.jpg',
    summary:
      'Plant foods supply non-heme iron, which is sensitive to meal enhancers and inhibitors. Simple habits like squeezing lemon over dal and spacing tea or coffee away from meals can noticeably improve absorption.',
    keyTakeaways: [
      'Vitamin C-rich foods (citrus, amla, bell peppers, tomatoes) significantly improve non-heme iron absorption in the same meal.',
      'Polyphenols in black tea and coffee can lower absorption if drunk directly alongside iron-rich meals.',
      'Never self-prescribe high-dose iron supplements without confirmed blood tests from a clinician.',
    ],
    sections: [
      {
        heading: 'Smart Kitchen Pairings',
        paragraphs: [
          'Good plant sources of iron include lentils, kidney beans, black sesame seeds, pumpkin seeds, tofu, and dark leafy greens. Pairing them with a visible splash of fresh lemon juice or chopped bell peppers supports uptake naturally.',
        ],
      },
      {
        heading: 'Spacing Beverages',
        paragraphs: [
          'If you enjoy chai, black tea, or coffee, consider keeping them about 45–60 minutes before or after your primary iron-rich meals rather than sipping them simultaneously.',
        ],
      },
    ],
    references: [
      {
        title: 'Iron — Fact Sheet for Health Professionals',
        source: 'NIH Office of Dietary Supplements',
        year: '2024',
        url: 'https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/',
      },
    ],
    relatedIds: ['art-b12', 'art-zinc', 'art-calcium'],
  },
  {
    id: 'art-calcium',
    slug: 'calcium-beyond-dairy',
    title: 'Calcium Beyond Dairy: Bioavailability Matters',
    subtitle: 'Why low-oxalate greens, calcium-set tofu, and fortified plant milks form a resilient foundation.',
    topic: 'Calcium',
    readTime: '5 min read',
    updatedAt: 'November 2026',
    image: '/images/shop-oatmilk.jpg',
    summary:
      'Meeting calcium needs without dairy is achievable when you prioritize well-absorbed plant sources—especially calcium-set tofu, fortified plant drinks, bok choy, kale, and ragi.',
    keyTakeaways: [
      'Check plant milk cartons: not all artisan or organic plant milks are fortified with calcium.',
      'Low-oxalate greens (bok choy, kale, mustard greens) offer higher calcium absorption than spinach.',
      'Adequate vitamin D and resistance exercise work alongside calcium to support long-term bone strength.',
    ],
    sections: [
      {
        heading: 'Choosing High-Bioavailability Sources',
        paragraphs: [
          'While spinach contains calcium, its high oxalate content prevents much of it from being absorbed. Focusing on kale, mustard greens, calcium-set tofu, sesame tahini, and fortified soy or oat milk gives your body more usable calcium.',
        ],
      },
    ],
    references: [
      {
        title: 'Calcium — Fact Sheet for Health Professionals',
        source: 'NIH Office of Dietary Supplements',
        year: '2024',
        url: 'https://ods.od.nih.gov/factsheets/Calcium-HealthProfessional/',
      },
    ],
    relatedIds: ['art-vitd', 'art-meal', 'art-iron'],
  },
  {
    id: 'art-vitd',
    slug: 'vitamin-d-sunlight-supplements',
    title: 'Vitamin D: Sunlight, Latitude & Winter Planning',
    subtitle: 'Why vitamin D status affects everyone—not just vegans—and how to evaluate supplementation sensibly.',
    topic: 'Vitamin D',
    readTime: '4 min read',
    updatedAt: 'October 2026',
    image: '/images/discover-jaipur.jpg',
    summary:
      'Few foods naturally contain vitamin D. Depending on skin tone, indoor schedules, sunscreen use, and season, many adults benefit from discussing testing and vitamin D2 or vegan D3 (lichen-derived) supplements with a doctor.',
    keyTakeaways: [
      'Vitamin D insufficiency is common across both omnivorous and plant-based populations, including in sunny regions where people work indoors.',
      'Vegan vitamin D3 derived from lichen and vitamin D2 are both plant-compatible options.',
      'Avoid mega-dosing without clinical guidance; fat-soluble vitamins accumulate in the body.',
    ],
    sections: [
      {
        heading: 'Why Indoor Living Matters',
        paragraphs: [
          'Even in cities like Jaipur, Delhi, or Bengaluru, glass windows block UVB rays needed for skin synthesis. Clothing coverage, air pollution, and morning/evening schedules also influence natural production.',
        ],
      },
    ],
    references: [
      {
        title: 'Vitamin D — Fact Sheet for Consumers',
        source: 'NIH Office of Dietary Supplements',
        year: '2024',
        url: 'https://ods.od.nih.gov/factsheets/VitaminD-Consumer/',
      },
    ],
    relatedIds: ['art-calcium', 'art-b12', 'art-omega'],
  },
  {
    id: 'art-omega',
    slug: 'omega-3-ala-epa-dha',
    title: 'Omega-3 Fatty Acids: ALA, EPA & Microalgae DHA',
    subtitle: 'Balancing daily flax, chia, and walnut intake with optional direct algae-derived EPA/DHA.',
    topic: 'Omega-3',
    readTime: '6 min read',
    updatedAt: 'December 2026',
    image: '/images/discover-bengaluru.jpg',
    summary:
      'Plant foods excel at providing ALA omega-3s (ground flaxseed, chia seeds, walnuts). Because conversion from ALA to EPA and DHA varies between individuals, some people also choose algae-oil supplements.',
    keyTakeaways: [
      'Grind flaxseeds before eating so the body can access the omega-3 oils inside the seed coat.',
      'One to two tablespoons of ground flax or chia seeds, or a small handful of walnuts, helps cover daily ALA recommendations.',
      'Microalgae oil offers a direct, fish-free source of EPA and DHA.',
    ],
    sections: [
      {
        heading: 'Understanding the Conversion Pathway',
        paragraphs: [
          'The human body converts a small fraction of dietary ALA into longer-chain EPA and DHA. Limiting excessive refined omega-6-heavy oils while eating whole seeds and walnuts supports a healthier fatty acid balance.',
        ],
      },
    ],
    references: [
      {
        title: 'Omega-3 Fatty Acids — Fact Sheet for Health Professionals',
        source: 'NIH Office of Dietary Supplements',
        url: 'https://ods.od.nih.gov/factsheets/Omega3FattyAcids-HealthProfessional/',
      },
    ],
    relatedIds: ['art-vitd', 'art-sports', 'art-meal'],
  },
  {
    id: 'art-zinc',
    slug: 'zinc-soaking-sprouting',
    title: 'Zinc in Whole Plant Foods: Soaking & Sprouting Benefits',
    subtitle: 'How traditional Indian kitchen techniques reduce phytates and unlock trace minerals.',
    topic: 'Zinc',
    readTime: '4 min read',
    updatedAt: 'October 2026',
    image: '/images/shop-groceries.jpg',
    summary:
      'Legumes, pumpkin seeds, cashews, and whole grains supply zinc, while traditional soaking, sprouting, and fermentation steps help improve bioavailability.',
    keyTakeaways: [
      'Soaking beans and lentils, fermenting dosa/idli batters, and baking sourdough all reduce phytic acid.',
      'Pumpkin seeds, hemp seeds, and cashews are easy daily zinc boosters.',
    ],
    sections: [
      {
        heading: 'Culinary Wisdom Meets Nutrition Science',
        paragraphs: [
          'Traditional food preparation methods passed down through Indian kitchens—such as overnight soaking of chickpeas and natural fermentation—directly improve mineral accessibility.',
        ],
      },
    ],
    references: [
      {
        title: 'Zinc — Fact Sheet for Health Professionals',
        source: 'NIH Office of Dietary Supplements',
        url: 'https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/',
      },
    ],
    relatedIds: ['art-iron', 'art-protein', 'art-iodine'],
  },
  {
    id: 'art-iodine',
    slug: 'iodine-thyroid-balance',
    title: 'Iodine & Thyroid Health: Finding the Middle Ground',
    subtitle: 'Why iodized table salt is a steady option compared with unpredictable seaweed levels.',
    topic: 'Iodine',
    readTime: '4 min read',
    updatedAt: 'September 2026',
    image: '/images/nutrition-editorial.jpg',
    summary:
      'Iodine supports normal thyroid hormone production. Because sea salt, Himalayan pink salt, and kosher salt are typically non-iodized, keeping a reliable source like iodized salt—or a measured supplement—prevents quiet shortfalls.',
    keyTakeaways: [
      'Gourmet pink or sea salts generally do not contain meaningful iodine unless explicitly fortified.',
      'Both too little and excessive iodine (such as frequent large servings of kelp) can disrupt thyroid function.',
    ],
    sections: [
      {
        heading: 'Keeping Intake Consistent',
        paragraphs: [
          'For home cooks who prefer specialty salts for finishing dishes, using standard iodized salt during everyday cooking—or discussing a gentle supplement dose with a clinician—helps keep intake steady.',
        ],
      },
    ],
    references: [
      {
        title: 'Iodine — Fact Sheet for Health Professionals',
        source: 'NIH Office of Dietary Supplements',
        url: 'https://ods.od.nih.gov/factsheets/Iodine-HealthProfessional/',
      },
    ],
    relatedIds: ['art-b12', 'art-zinc', 'art-meal'],
  },
  {
    id: 'art-meal',
    slug: 'balanced-vegan-meal-planning-plate',
    title: 'The Balanced Plant-Based Plate: Weekly Meal Planning',
    subtitle: 'A calm, sustainable framework uniting legumes, colorful produce, whole grains, and healthy fats.',
    topic: 'Vegan meal planning',
    readTime: '6 min read',
    updatedAt: 'December 2026',
    image: '/images/hero-editorial.jpg',
    summary:
      'Healthy plant-based eating works best when it feels abundant and joyful—not restrictive. Organizing plates into four visual quadrants keeps shopping lists effortless.',
    keyTakeaways: [
      'Fill half your plate with colorful vegetables and seasonal fruits.',
      'Dedicate one quarter to whole grains or starchy roots (brown rice, millets, sourdough, sweet potato).',
      'Fill the remaining quarter with protein-rich legumes, tofu, or tempeh, plus a drizzle of healthy fats.',
    ],
    sections: [
      {
        heading: 'Sample Sunday Prep Rhythm (90 Minutes)',
        paragraphs: [
          'Cook one pot of lentils or chickpeas, roast a tray of seasonal vegetables, prepare one versatile tahini or cashew herb dressing, and rinse a container of greens. Mix and match throughout the week with fresh flatbreads or grains.',
        ],
      },
    ],
    references: [
      {
        title: 'Healthy Eating Plate Framework',
        source: 'Harvard T.H. Chan School of Public Health',
        url: 'https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/',
      },
    ],
    relatedIds: ['art-protein', 'art-b12', 'art-iron'],
  },
  {
    id: 'art-sports',
    slug: 'vegan-sports-nutrition-recovery',
    title: 'Fueling Performance & Recovery on Plants',
    subtitle: 'Carbohydrate timing, total calories, and leucine-rich plant protein strategies for active adults.',
    topic: 'Sports nutrition',
    readTime: '6 min read',
    updatedAt: 'December 2026',
    image: '/images/shop-protein.jpg',
    summary:
      'Endurance and strength athletes thrive on thoughtfully planned plant-based diets. Focusing on enough total energy, steady hydration, and well-timed protein blends supports training adaptation.',
    keyTakeaways: [
      'Whole-food plant diets can be high in fibre; before hard workouts, simpler lower-fibre carbohydrates (banana, sourdough toast, dates) digest more comfortably.',
      'Blended pea-and-rice protein powders offer an amino acid profile comparable to whey for post-workout convenience.',
      'Consistent hydration and electrolytes matter especially when training in warm Indian climates.',
    ],
    sections: [
      {
        heading: 'Pre- and Post-Training Practicality',
        paragraphs: [
          'Pair a light carbohydrate snack 45–90 minutes before training, then follow intense sessions with a balanced meal containing 20–35g of plant protein alongside replenishing carbohydrates and colorful produce.',
        ],
      },
    ],
    references: [
      {
        title: 'Nutrition and Athletic Performance — Joint Position Statement',
        source: 'Academy of Nutrition and Dietetics / ACSM',
        url: 'https://www.eatright.org/',
      },
    ],
    relatedIds: ['art-protein', 'art-omega', 'art-iron'],
  },
];
