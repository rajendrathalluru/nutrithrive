import potatoPoblanoTacosImg from '../assets/images/winter-potato-poblano-tacos.jpg';
import winterSquashPastaImg from '../assets/images/winter-squash-pasta.jpg';
import blackEyedPeaStewImg from '../assets/images/winter-black-eyed-pea-stew.jpg';

export interface SeasonalIngredientGroup {
  heading?: string;
  items: string[];
}

export interface SeasonalRecipe {
  id: string;
  title: string;
  seasonLabel: string;
  source: string;
  difficulty: 'Easy' | 'Moderate' | 'More Involved';
  difficultyTone: 'sage' | 'wheat' | 'terra';
  servingsLabel: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  ingredientGroups: SeasonalIngredientGroup[];
  directions: string[];
  tips?: string[];
}

export const WINTER_SEASONAL_RECIPES: SeasonalRecipe[] = [
  {
    id: 'easy-potato-poblano-tacos',
    title: 'Easy Potato Poblano Tacos',
    seasonLabel: 'Winter Seasonal Highlight',
    source: 'This Savory Vegan',
    difficulty: 'Easy',
    difficultyTone: 'sage',
    servingsLabel: '8 tacos',
    summary:
      'Crispy oven-baked corn tortillas layered with smashed black beans, seasoned roasted potatoes, tender poblano peppers, and a bright garlic-lime sauce.',
    highlights: ['Oven-baked', 'Plant-forward', 'Crispy corn tortillas'],
    image: potatoPoblanoTacosImg,
    imageAlt:
      'Crispy baked corn tortilla potato poblano tacos filled with black beans, roasted potatoes, and poblano slices, drizzled with garlic-lime sauce and cilantro',
    ingredientGroups: [
      {
        heading: 'Potatoes',
        items: [
          '1 pound potatoes, cut in bite-sized pieces',
          '2 poblano peppers, de-seeded and sliced',
          '2 tablespoons taco seasoning',
          'Olive oil',
        ],
      },
      {
        heading: 'Tacos',
        items: [
          '1 cup cooked or canned & drained black beans',
          '8 corn tortillas',
          'Olive oil',
        ],
      },
      {
        heading: 'Sauce',
        items: [
          '4 tablespoons mayo or sour cream',
          '1 clove garlic, finely diced',
          '1/2 lime, juiced',
          'Salt & pepper to taste',
        ],
      },
      {
        heading: 'Optional Toppings',
        items: [
          'Hot sauce',
          'Fresh parsley or cilantro, finely diced',
        ],
      },
    ],
    directions: [
      'Preheat the oven to 425°F.',
      'Add the potatoes, poblano, a drizzle of oil, and taco seasoning to the baking dish. Toss to coat evenly.',
      'Place in the oven and bake for 25 minutes, flipping halfway. Be sure to keep an eye on the poblano so that it does not burn. Remove from the oven.',
      'Combine the sauce ingredients in a bowl and stir to combine. Taste and adjust seasonings as needed. Set aside.',
      'Lower the oven to 400°F. Transfer the beans to a bowl and use a fork to crush them into a spread. Add a splash of water to make them easier to spread.',
      'Wrap the tortillas in a moist paper towel and place in the microwave for 30 seconds.',
      'Working one at a time, coat a tortilla in oil and place on your baking sheet, then spread a layer of beans on the top side. Top the beans with some poblano slices and potatoes. Fold in half and repeat with the remaining ingredients.',
      'Place the tacos in the oven and cook for 10 minutes. Flip and cook for an additional 5 minutes, or until crispy.',
      'Remove from the oven and serve with the sauce and optional toppings.',
    ],
  },
  {
    id: 'pasta-with-winter-squash-tomatoes',
    title: 'Pasta with Winter Squash & Tomatoes',
    seasonLabel: 'Winter Seasonal Highlight',
    source: 'Greater Chicago Food Depository',
    difficulty: 'Moderate',
    difficultyTone: 'wheat',
    servingsLabel: '4 servings',
    summary:
      'Whole-wheat pasta tossed with tender simmered butternut squash, diced tomatoes, garlic, and a gentle kick of red pepper flakes.',
    highlights: ['Whole wheat', '5 simple steps', 'Creamy option'],
    image: winterSquashPastaImg,
    imageAlt:
      'Whole wheat pasta tossed with golden diced butternut squash, simmered diced tomatoes, garlic, red pepper flakes, and fresh minced parsley',
    ingredientGroups: [
      {
        heading: 'Main Ingredients',
        items: [
          '8 ounces pasta, whole wheat if possible',
          '3 tablespoons cooking oil',
          'Red pepper flakes, to taste',
          'Salt and pepper, to taste',
          'Grated Parmesan cheese (optional)',
          '5 cups butternut squash, diced',
          '2 cups tomatoes, diced',
          '1/4 cup onion, diced',
          '3 cloves garlic, minced',
        ],
      },
      {
        heading: 'Optional',
        items: [
          'Add 1/2 cup of coconut milk to make the recipe extra creamy',
          'Top with minced fresh parsley',
        ],
      },
    ],
    directions: [
      'Bring a large pot of water to a boil.',
      'While water is heating, add oil to a medium skillet over medium heat.',
      'Add onion, garlic, and red pepper flakes. Cook for 1 minute. Add tomatoes, squash, salt, and pepper. Cook until tender, about 15 minutes.',
      'When squash is done cooking, cook pasta until tender according to package instructions.',
      'Drain pasta and combine with squash and tomato sauce. Serve hot with parsley or Parmesan cheese if desired.',
    ],
    tips: [
      'You can substitute 1 (14.5 ounce) can of diced tomatoes for the fresh tomatoes if desired.',
      'Stir in 1/2 cup coconut milk with the finished squash and tomatoes for a velvety, dairy-free creamy sauce.',
    ],
  },
  {
    id: 'black-eyed-pea-stew',
    title: 'Black Eyed Pea Stew',
    seasonLabel: 'Winter Seasonal Highlight',
    source: 'Tufts University',
    difficulty: 'More Involved',
    difficultyTone: 'terra',
    servingsLabel: 'Serves 6',
    summary:
      'A hearty one-pot winter stew brimming with fiber-rich black-eyed peas, chewy pearl barley, sun-dried tomatoes, fresh oregano, and tender kale.',
    highlights: ['One-pot stew', 'High fiber', 'Make-ahead friendly'],
    image: blackEyedPeaStewImg,
    imageAlt:
      'Hearty winter black-eyed pea stew with pearl barley, dark green chopped kale, and ruby sun-dried tomatoes in a ceramic bowl with a wooden spoon',
    ingredientGroups: [
      {
        heading: 'Stew Ingredients',
        items: [
          '2 Tbsp olive oil',
          '1 medium onion, sliced',
          '2 tsp garlic, minced',
          '8 cups low-sodium chicken broth',
          '3/4 cup barley',
          '1 cup finely chopped sun-dried tomatoes',
          '1 Tbsp finely chopped fresh oregano (or 1 tsp dried)',
          'Freshly ground black pepper to taste',
          'Red pepper flakes to taste',
          '2 Tbsp balsamic vinegar',
          '1 bunch (about 2 cups) kale, stems removed and roughly chopped',
          '3 cups cooked black-eyed peas (from dry or canned, rinsed and drained—preferably no salt added or low sodium)',
          '1/2 tsp salt',
        ],
      },
    ],
    directions: [
      'Heat the oil in a heavy-bottomed stock pot over medium heat.',
      'Add the onion and garlic. Cook until the onions are translucent, stirring often, about 5 minutes.',
      'Add chicken broth, barley, tomatoes, oregano, pepper, red pepper flakes, and balsamic vinegar.',
      'Bring to a boil then reduce heat and simmer until barley is soft, approximately 30 minutes.',
      'Add kale and black-eyed peas and cook an additional 10 minutes.',
      'Serve immediately or cover, refrigerate, and reheat before serving.',
    ],
  },
];
