const appliances = [
  {
    name: 'Rice Cooker',
    status: 'Ready',
    bestFor: 'Rice bowls, congee, one-pot meals',
    note: 'Best when you want a hands-off base that picks up flavor from everything else in the pot.',
    tone: 'gold',
  },
  {
    name: 'Air Fryer',
    status: 'Ready',
    bestFor: 'Crispy proteins, vegetables, fast reheats',
    note: 'Ideal for speed and texture when you want a browned finish without deep frying.',
    tone: 'clay',
  },
  {
    name: 'Steam Oven',
    status: 'Ready',
    bestFor: 'Fish, dumplings, eggs, vegetables',
    note: 'Great for gentle cooking, delicate textures, and keeping moisture where it belongs.',
    tone: 'teal',
  },
];

const recipes = [
  {
    id: 'garlic-soy-salmon',
    name: 'Garlic Soy Salmon',
    appliance: 'Air Fryer',
    tone: 'clay',
    photo: './assets/garlic-soy-salmon.png',
    summary: 'Crispy edges, a glossy glaze, and a fast cook time make this a dependable weeknight anchor.',
    focus: 'Weeknight dinner',
    tidbit: 'A thin glaze usually works better than a heavy sauce in the air fryer because it sets before the fish overcooks.',
    storage: 'Store chilled for up to 2 days in a sealed container.',
    reheat: 'Reheat briefly at low heat so the salmon stays juicy.',
    difficulty: 'Easy',
    servings: '2',
    prep: '10 min',
    cook: '12 min',
    ingredients: ['Salmon fillets', 'Garlic', 'Soy sauce', 'Honey', 'Lemon', 'Black pepper', 'Scallions'],
    keyIngredients: ['Salmon', 'Soy sauce', 'Garlic', 'Honey'],
    watchOutFor: ['Salmon', 'Honey'],
    steps: [
      'Whisk the soy sauce, honey, garlic, lemon, and pepper into a quick glaze.',
      'Brush the salmon lightly and let it sit while the air fryer preheats.',
      'Cook until the edges look crisp and the center still feels tender.',
      'Finish with a spoon of extra glaze and a squeeze of lemon.',
    ],
  },
  {
    id: 'chicken-mushroom-rice',
    name: 'Chicken Mushroom Rice',
    appliance: 'Rice Cooker',
    tone: 'gold',
    photo: './assets/chicken-mushroom-rice.png',
    summary: 'A complete meal cooked in one pot with savory chicken, fragrant mushrooms, and ginger.',
    focus: 'Batch prep lunch',
    tidbit: 'The rice cooker lets the chicken juices season the grains directly, so every spoonful tastes fuller.',
    storage: 'Keeps well in the fridge for 3 days.',
    reheat: 'Sprinkle with a little water before reheating to bring the rice back to life.',
    difficulty: 'Easy',
    servings: '3',
    prep: '15 min',
    cook: '25 min',
    ingredients: ['Chicken thighs', 'Rice', 'Shiitake mushrooms', 'Ginger', 'Soy sauce', 'Scallions', 'Sesame oil'],
    keyIngredients: ['Chicken thighs', 'Rice', 'Shiitake mushrooms', 'Ginger'],
    watchOutFor: ['Rice', 'Ginger'],
    steps: [
      'Rinse the rice and place it in the cooker with water or broth.',
      'Add sliced mushrooms, ginger, soy sauce, and seasoned chicken pieces.',
      'Cook on the usual rice setting until the grains are tender and fragrant.',
      'Fluff gently and finish with scallions before serving.',
    ],
  },
  {
    id: 'steamed-egg-custard',
    name: 'Steamed Egg Custard',
    appliance: 'Steam Oven',
    tone: 'teal',
    photo: './assets/steamed-egg-custard.png',
    summary: 'Soft, silky, and comforting with a savory broth base that feels light but satisfying.',
    focus: 'Light meal',
    tidbit: 'Straining the egg mixture once removes bubbles and helps the custard stay silky.',
    storage: 'Best eaten fresh, but it will keep chilled for 1 day.',
    reheat: 'Warm it gently in the steam oven to avoid splitting the custard.',
    difficulty: 'Easy',
    servings: '2',
    prep: '10 min',
    cook: '15 min',
    ingredients: ['Eggs', 'Broth', 'Soy sauce', 'Scallions', 'Sesame oil'],
    keyIngredients: ['Eggs', 'Broth', 'Soy sauce', 'Scallions'],
    watchOutFor: ['Eggs', 'Broth'],
    steps: [
      'Whisk eggs with warm broth until the mixture looks smooth and even.',
      'Strain if you want an especially silky finish.',
      'Steam gently until the custard just sets in the center.',
      'Top with scallions and a few drops of sesame oil.',
    ],
  },
  {
    id: 'crispy-tofu-bites',
    name: 'Crispy Tofu Bites',
    appliance: 'Air Fryer',
    tone: 'clay',
    photo: './assets/crispy-tofu-bites.png',
    summary: 'Golden tofu cubes that work well for bowls, wraps, or quick meal-prep lunches.',
    focus: 'Vegetarian lunch',
    tidbit: 'Pressing tofu well matters more than adding extra seasoning, because moisture is what blocks the crust.',
    storage: 'Refrigerate for up to 3 days.',
    reheat: 'Air fry again for a couple of minutes to bring the crunch back.',
    difficulty: 'Easy',
    servings: '3',
    prep: '15 min',
    cook: '14 min',
    ingredients: ['Firm tofu', 'Cornstarch', 'Soy sauce', 'Paprika', 'Sesame oil', 'Garlic powder'],
    keyIngredients: ['Firm tofu', 'Cornstarch', 'Soy sauce', 'Paprika'],
    watchOutFor: ['Tofu moisture', 'Cornstarch'],
    steps: [
      'Press the tofu, cut it into cubes, and coat it lightly with cornstarch.',
      'Season with soy sauce, paprika, and a touch of sesame oil.',
      'Air fry until the edges are crisp and the centers stay soft.',
      'Serve with rice, greens, or a dipping sauce.',
    ],
  },
  {
    id: 'herbed-fish-vegetables',
    name: 'Herbed Fish with Vegetables',
    appliance: 'Steam Oven',
    tone: 'teal',
    photo: './assets/herbed-fish-vegetables.png',
    summary: 'A light meal with fresh herbs, vegetables, and clean flavor from the steam oven.',
    focus: 'Balanced dinner',
    tidbit: 'Steam cooking keeps the fish moist, so the herbs stay bright instead of turning harsh.',
    storage: 'Best within 2 days for the freshest texture.',
    reheat: 'Warm gently so the fish does not dry out.',
    difficulty: 'Easy',
    servings: '2',
    prep: '12 min',
    cook: '18 min',
    ingredients: ['White fish', 'Zucchini', 'Carrot', 'Lemon', 'Herbs', 'Olive oil'],
    keyIngredients: ['White fish', 'Zucchini', 'Carrot', 'Lemon'],
    watchOutFor: ['White fish', 'Lemon'],
    steps: [
      'Arrange the fish and sliced vegetables on a tray with herbs and lemon.',
      'Drizzle lightly with oil and season with salt and pepper.',
      'Steam until the fish flakes easily and the vegetables turn tender.',
      'Finish with extra lemon for brightness.',
    ],
  },
  {
    id: 'thai-coconut-oat-congee',
    name: 'Thai Coconut Oat Congee',
    appliance: 'Rice Cooker',
    tone: 'olive',
    photo: './assets/thai-coconut-oat-congee.png',
    summary: 'Creamy, comforting, and good for breakfast or a light dinner with a tropical twist.',
    focus: 'Cozy breakfast',
    tidbit: 'A little rice in the oats gives the bowl more body and turns the texture closer to classic congee.',
    storage: 'Keeps well for 3 days and thickens slightly as it rests.',
    reheat: 'Add a splash of water or coconut milk before reheating.',
    difficulty: 'Easy',
    servings: '2',
    prep: '8 min',
    cook: '30 min',
    ingredients: ['Rolled oats', 'Coconut milk', 'Jasmine rice', 'Scallions', 'Sesame oil', 'Salt'],
    keyIngredients: ['Rolled oats', 'Coconut milk', 'Jasmine rice', 'Scallions'],
    watchOutFor: ['Coconut milk', 'Rice'],
    steps: [
      'Combine oats, a handful of rice, coconut milk, and water in the cooker.',
      'Cook until the mixture turns creamy and soft.',
      'Stir in salt and top with scallions and sesame oil.',
      'Add chili crisp or herbs if you want more contrast.',
    ],
  },
  {
    id: 'tomato-ginger-rice-edamame',
    name: 'Tomato Ginger Rice with Edamame',
    appliance: 'Rice Cooker',
    tone: 'gold',
    photo: './assets/tomato-ginger-rice-edamame.png',
    summary: 'Bright, savory rice with enough vegetables to feel complete and satisfying on its own.',
    focus: 'Meal-prep lunch',
    tidbit: 'Tomato adds acidity that keeps a rice-cooker meal from tasting flat or too heavy.',
    storage: 'Store for up to 3 days and portion for easy lunches.',
    reheat: 'Fluff with a fork and warm with a teaspoon of water.',
    difficulty: 'Easy',
    servings: '3',
    prep: '12 min',
    cook: '24 min',
    ingredients: ['Rice', 'Tomatoes', 'Fresh ginger', 'Edamame', 'Scallions', 'Soy sauce'],
    keyIngredients: ['Rice', 'Tomatoes', 'Fresh ginger', 'Edamame'],
    watchOutFor: ['Tomatoes', 'Fresh ginger'],
    steps: [
      'Mix rice with chopped tomatoes, ginger, soy sauce, and water in the cooker.',
      'Let the rice cook fully before stirring through the edamame.',
      'Rest for a few minutes so the flavors settle.',
      'Finish with scallions and a light drizzle of sesame oil.',
    ],
  },
];

const weeklyCalendar = [
  { day: 'Mon', recipeId: 'chicken-mushroom-rice', mealType: 'Batch prep lunch', note: 'Set up lunches for the first half of the week.' },
  { day: 'Tue', recipeId: 'garlic-soy-salmon', mealType: 'Weeknight dinner', note: 'Fast cook, strong flavor, little cleanup.' },
  { day: 'Wed', recipeId: 'steamed-egg-custard', mealType: 'Light meal', note: 'Keep dinner soft and easy in the middle of the week.' },
  { day: 'Thu', recipeId: 'crispy-tofu-bites', mealType: 'Vegetarian lunch', note: 'Good for bowls, wraps, or a second-day lunch.' },
  { day: 'Fri', recipeId: 'herbed-fish-vegetables', mealType: 'Balanced dinner', note: 'A clean finish for a busier day.' },
  { day: 'Sat', recipeId: 'thai-coconut-oat-congee', mealType: 'Cozy breakfast', note: 'Slow weekend comfort with minimal effort.' },
  { day: 'Sun', recipeId: 'tomato-ginger-rice-edamame', mealType: 'Reset lunch', note: 'Use the last pantry items before the next shop.' },
];

const extras = [
  {
    title: 'Shopping list generator',
    tag: 'Planning',
    description: 'Auto-build a grocery list from the selected recipes so the weekly plan turns into a real shopping run.',
  },
  {
    title: 'Pantry matcher',
    tag: 'Reuse',
    description: 'Let users type what they already have and surface the recipes that fit those ingredients best.',
  },
  {
    title: 'Leftover ideas',
    tag: 'Waste less',
    description: 'Show what each recipe can turn into on day two so the menu feels intentional, not repetitive.',
  },
  {
    title: 'Nutrition snapshot',
    tag: 'Health',
    description: 'Add a fast read on protein, fiber, and servings for every recipe card.',
  },
  {
    title: 'Batch prep mode',
    tag: 'Efficiency',
    description: 'Group recipes into one prep session and show shared ingredients side by side.',
  },
  {
    title: 'Dietary filters',
    tag: 'Filter',
    description: 'Add vegetarian, high protein, low effort, or gluten-free toggles for easier browsing.',
  },
];

const applianceOrder = ['All', ...appliances.map((appliance) => appliance.name)];

const els = {
  heroStats: document.getElementById('hero-stats'),
  heroAppliances: document.getElementById('hero-appliances'),
  shelfGrid: document.getElementById('shelf-grid'),
  filters: document.getElementById('filters'),
  recipeGrid: document.getElementById('recipe-grid'),
  calendarGrid: document.getElementById('calendar-grid'),
  extrasGrid: document.getElementById('extras-grid'),
  featuredTitle: document.getElementById('featured-title'),
  featuredAppliance: document.getElementById('featured-appliance'),
  featuredSummary: document.getElementById('featured-summary'),
  featuredTidbit: document.getElementById('featured-tidbit'),
  featuredIngredients: document.getElementById('featured-ingredients'),
  featuredWatchout: document.getElementById('featured-watchout'),
  featuredStats: document.getElementById('featured-stats'),
  featuredStatus: document.getElementById('featured-status'),
  featuredPhoto: document.getElementById('featured-photo'),
  detailTitle: document.getElementById('detail-title'),
  detailAppliance: document.getElementById('detail-appliance'),
  detailSummary: document.getElementById('detail-summary'),
  detailStats: document.getElementById('detail-stats'),
  detailIngredients: document.getElementById('detail-ingredients'),
  detailWatchout: document.getElementById('detail-watchout'),
  detailGather: document.getElementById('detail-gather'),
  detailSteps: document.getElementById('detail-steps'),
  detailTidbit: document.getElementById('detail-tidbit'),
  detailStorage: document.getElementById('detail-storage'),
  detailReheat: document.getElementById('detail-reheat'),
};

let activeFilter = 'All';
let activeRecipeId = 'garlic-soy-salmon';

function tonePalette(tone) {
  const palettes = {
    gold: {
      swatch: '#f1eee1',
      badgeBackground: '#f1eee1',
      text: '#1d231f',
      border: 'rgba(29, 35, 31, 0.08)',
      accent: '#2c6b4b',
    },
    clay: {
      swatch: '#ff5d2d',
      badgeBackground: 'rgba(255, 93, 45, 0.12)',
      text: '#a44422',
      border: 'rgba(255, 93, 45, 0.28)',
      accent: '#ff5d2d',
    },
    teal: {
      swatch: '#2c6b4b',
      badgeBackground: 'rgba(44, 107, 75, 0.12)',
      text: '#2c6b4b',
      border: 'rgba(44, 107, 75, 0.28)',
      accent: '#2c6b4b',
    },
    olive: {
      swatch: '#74737a',
      badgeBackground: 'rgba(116, 115, 122, 0.12)',
      text: '#5d6065',
      border: 'rgba(116, 115, 122, 0.24)',
      accent: '#74737a',
    },
  };
  return palettes[tone] || palettes.gold;
}

function toneToColor(tone) {
  return tonePalette(tone).swatch;
}

function toneTagStyle(tone) {
  const palette = tonePalette(tone);
  return 'background:' + palette.badgeBackground + ';border-color:' + palette.border + ';color:' + palette.text;
}

function applyToneBadge(element, tone) {
  const palette = tonePalette(tone);
  element.style.background = palette.badgeBackground;
  element.style.borderColor = palette.border;
  element.style.color = palette.text;
}

function statMarkup(label, value) {
  return `<div class="stat-card"><span class="stat-label">${label}</span><span class="stat-value">${value}</span></div>`;
}

function chipMarkup(text, tone) {
  return `<span class="chip" data-tone="${tone}">${text}</span>`;
}

function pillMarkup(text) {
  return `<span class="meta-pill">${text}</span>`;
}

function getRecipe(recipeId) {
  return recipes.find((recipe) => recipe.id === recipeId) || recipes[0];
}

function renderHeroSummary() {
  els.heroStats.innerHTML = [
    { label: 'Appliances', value: String(appliances.length) },
    { label: 'Recipes', value: String(recipes.length) },
    { label: 'Days planned', value: String(weeklyCalendar.length) },
  ]
    .map((stat) => statMarkup(stat.label, stat.value))
    .join('');

  els.heroAppliances.innerHTML = appliances
    .map((appliance) => chipMarkup(appliance.name, appliance.tone))
    .join('');
}

function renderShelf() {
  els.shelfGrid.innerHTML = appliances
    .map(
      (appliance) => `
        <article class="shelf-card">
          <div class="accent-line" style="background:${toneToColor(appliance.tone)}"></div>
          <span class="status-pill">${appliance.status}</span>
          <h3>${appliance.name}</h3>
          <p><strong>Best for:</strong> ${appliance.bestFor}</p>
          <p>${appliance.note}</p>
        </article>
      `,
    )
    .join('');
}

function renderFilters() {
  els.filters.innerHTML = applianceOrder
    .map(
      (name) =>
        `<button class="filter-btn ${name === activeFilter ? 'is-active' : ''}" type="button" data-filter="${name}">${name}</button>`,
    )
    .join('');

  els.filters.querySelectorAll('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter || 'All';
      renderFilters();
      renderRecipes();
    });
  });
}

function recipeCardMarkup(recipe) {
  const keyIngredients = recipe.keyIngredients.map((ingredient) => chipMarkup(ingredient, recipe.tone)).join('');
  const meta = [
    pillMarkup(`${recipe.prep} prep`),
    pillMarkup(`${recipe.cook} cook`),
    pillMarkup(`${recipe.servings} servings`),
    pillMarkup(recipe.difficulty),
  ].join('');

  return `
    <article
      class="recipe-card ${recipe.id === activeRecipeId ? 'is-active' : ''}"
      data-id="${recipe.id}"
      role="button"
      tabindex="0"
      aria-label="Open ${recipe.name}"
    >
      <div class="recipe-card__media">
        <img src="${recipe.photo}" alt="${recipe.name}" loading="lazy" />
      </div>
      <div class="recipe-card__top">
        <div>
          <span class="appliance-tag" style="${toneTagStyle(recipe.tone)}">${recipe.appliance}</span>
          <h3>${recipe.name}</h3>
        </div>
        <span class="status-pill">${recipe.focus}</span>
      </div>
      <p>${recipe.summary}</p>
      <div class="recipe-meta">${meta}</div>
      <div>
        <p class="section-mini-title">Key ingredients</p>
        <div class="chip-row">${keyIngredients}</div>
      </div>
      <p class="recipe-note">Watch for: ${recipe.watchOutFor.join(', ')}</p>
      <p class="tidbit">${recipe.tidbit}</p>
    </article>
  `;
}

function bindSelectableCards(selector, onSelect) {
  document.querySelectorAll(selector).forEach((card) => {
    const id = card.dataset.id;
    card.addEventListener('click', () => onSelect(id));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onSelect(id);
      }
    });
  });
}

function renderRecipes() {
  const visibleRecipes =
    activeFilter === 'All'
      ? recipes
      : recipes.filter((recipe) => recipe.appliance === activeFilter);

  if (visibleRecipes.length > 0 && !visibleRecipes.some((recipe) => recipe.id === activeRecipeId)) {
    activeRecipeId = visibleRecipes[0].id;
  }

  els.recipeGrid.innerHTML = visibleRecipes.map((recipe) => recipeCardMarkup(recipe)).join('');

  bindSelectableCards('.recipe-card', selectRecipe);
}

function calendarCardMarkup(entry) {
  const recipe = getRecipe(entry.recipeId);
  const isActive = recipe.id === activeRecipeId ? 'is-active' : '';
  const keyIngredients = recipe.keyIngredients.slice(0, 2).map((ingredient) => chipMarkup(ingredient, recipe.tone)).join('');

  return `
    <article
      class="calendar-card ${isActive}"
      data-id="${recipe.id}"
      role="button"
      tabindex="0"
      aria-label="Open ${entry.day} recipe ${recipe.name}"
    >
      <span class="day-name">${entry.day}</span>
      <h3>${recipe.name}</h3>
      <p class="calendar-note">${entry.mealType}</p>
      <p>${entry.note}</p>
      <div class="calendar-meta">
        <span class="appliance-tag" style="${toneTagStyle(recipe.tone)}">${recipe.appliance}</span>
        <span class="meta-pill">${recipe.prep} + ${recipe.cook}</span>
      </div>
      <div class="calendar-key">${keyIngredients}</div>
    </article>
  `;
}

function renderCalendar() {
  els.calendarGrid.innerHTML = weeklyCalendar.map((entry) => calendarCardMarkup(entry)).join('');
  bindSelectableCards('.calendar-card', selectRecipe);
}

function renderExtras() {
  els.extrasGrid.innerHTML = extras
    .map(
      (extra) => `
        <article class="extra-card">
          <span class="extra-tag">${extra.tag}</span>
          <h3>${extra.title}</h3>
          <p>${extra.description}</p>
        </article>
      `,
    )
    .join('');
}

function syncSelection() {
  const recipe = getRecipe(activeRecipeId);
  const color = toneToColor(recipe.tone);

  els.featuredTitle.textContent = recipe.name;
  els.featuredAppliance.textContent = recipe.appliance;
  const badgePalette = tonePalette(recipe.tone);
  els.featuredAppliance.style.color = badgePalette.accent;
  els.featuredSummary.textContent = recipe.summary;
  els.featuredTidbit.textContent = recipe.tidbit;
  els.featuredStatus.textContent = recipe.focus;
  applyToneBadge(els.featuredStatus, recipe.tone);
  els.featuredPhoto.src = recipe.photo;
  els.featuredPhoto.alt = recipe.name;
  els.featuredStats.innerHTML = [
    statMarkup('Prep', recipe.prep),
    statMarkup('Cook', recipe.cook),
    statMarkup('Servings', recipe.servings),
    statMarkup('Difficulty', recipe.difficulty),
  ].join('');
  els.featuredIngredients.innerHTML = recipe.keyIngredients.map((ingredient) => chipMarkup(ingredient, recipe.tone)).join('');
  els.featuredWatchout.innerHTML = recipe.watchOutFor.map((ingredient) => chipMarkup(ingredient, recipe.tone)).join('');

  els.detailTitle.textContent = recipe.name;
  els.detailAppliance.textContent = recipe.appliance;
  applyToneBadge(els.detailAppliance, recipe.tone);
  els.detailSummary.textContent = recipe.summary;
  els.detailStats.innerHTML = [
    statMarkup('Prep', recipe.prep),
    statMarkup('Cook', recipe.cook),
    statMarkup('Servings', recipe.servings),
    statMarkup('Difficulty', recipe.difficulty),
  ].join('');
  els.detailIngredients.innerHTML = recipe.keyIngredients.map((ingredient) => chipMarkup(ingredient, recipe.tone)).join('');
  els.detailWatchout.innerHTML = recipe.watchOutFor.map((ingredient) => chipMarkup(ingredient, recipe.tone)).join('');
  els.detailGather.innerHTML = recipe.ingredients.map((ingredient) => `<li>${ingredient}</li>`).join('');
  els.detailSteps.innerHTML = recipe.steps.map((step) => `<li>${step}</li>`).join('');
  els.detailTidbit.textContent = recipe.tidbit;
  els.detailStorage.textContent = recipe.storage;
  els.detailReheat.textContent = recipe.reheat;
}

function selectRecipe(recipeId) {
  activeRecipeId = recipeId;
  syncSelection();
  renderRecipes();
  renderCalendar();
}

function init() {
  renderHeroSummary();
  renderShelf();
  renderFilters();
  renderRecipes();
  renderCalendar();
  renderExtras();
  syncSelection();
}

init();
