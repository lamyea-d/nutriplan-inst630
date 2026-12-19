
/* NutriPlan JavaScript */

// Get elements from the HTML
const profileForm = document.querySelector('#profile-form');
const bloodForm = document.querySelector('#blood-form');
const mealGrid = document.querySelector('#meal-grid');
const detail = document.querySelector('#recipe-detail');

let recipes = [];

const defaultProfile = {
  goal: 'balanced',
  craving: 'any',
  diet: 'any',
  allergies: []
};

// Get the user's selected preferences
function getProfile() {
  return {
    goal: document.querySelector('#goal').value,
    craving: document.querySelector('#craving').value,
    diet: document.querySelector('#diet').value,
    allergies: [...document.querySelectorAll('[name="allergy"]:checked')]
      .map(input => input.value)
  };
}

// Set the form values using saved preferences
function setProfile(profile) {
  document.querySelector('#goal').value = profile.goal || 'balanced';
  document.querySelector('#craving').value = profile.craving || 'any';
  document.querySelector('#diet').value = profile.diet || 'any';

  document.querySelectorAll('[name="allergy"]').forEach(input => {
    input.checked = (profile.allergies || []).includes(input.value);
  });
}

// Check if a recipe matches the user's preferences
function matches(recipe, profile) {
  const allergySafe = !recipe.allergens.some(allergen =>
    profile.allergies.includes(allergen)
  );

  const dietSafe = profile.diet === 'any' || recipe.diet === 'vegetarian';

  const cravingMatch =
    profile.craving === 'any' || recipe.craving === profile.craving;

  const goalMatch =
    profile.goal === 'balanced' ||
    (profile.goal === 'protein' && recipe.protein >= 18) ||
    (profile.goal === 'iron' && recipe.ironRich);

  return allergySafe && dietSafe && cravingMatch && goalMatch;
}

// Display recipes that match the selected filters
function renderMeals() {
  const profile = getProfile();
  const filtered = recipes.filter(recipe => matches(recipe, profile));

  detail.hidden = true;
  mealGrid.replaceChildren();

  document.querySelector('#meal-status').textContent =
    `${filtered.length} matching meal${filtered.length === 1 ? '' : 's'} 
    found. Recipes are general ideas, not medical recommendations.`;

  // Show a message if no recipes match
  if (!filtered.length) {
    const p = document.createElement('p');
    p.textContent =
      'No recipes match every filter. Try a different craving or goal. Never remove a necessary allergy restriction.';
    mealGrid.append(p);
    return;
  }

  // Create a card for each matching recipe
  filtered.forEach(recipe => {
    const card = document.createElement('article');
    card.className = 'meal-card';

    const art = document.createElement('div');
    art.className = 'meal-emoji';
    art.setAttribute('aria-hidden', 'true');
    art.textContent = recipe.emoji;

    const content = document.createElement('div');
    content.className = 'meal-content';

    const title = document.createElement('h3');
    title.textContent = recipe.name;

    const info = document.createElement('p');
    info.textContent =
      `${recipe.category} · About ${recipe.calories} kcal · ${recipe.protein}g protein`;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'View recipe';
    button.addEventListener('click', () => showRecipe(recipe));

    content.append(title, info, button);
    card.append(art, content);
    mealGrid.append(card);
  });
}

// Show ingredients and instructions for a selected recipe
function showRecipe(recipe) {
  detail.replaceChildren();

  const title = document.createElement('h3');
  title.textContent = recipe.name;

  const intro = document.createElement('p');
  intro.textContent =
    `Illustrative nutrition: ${recipe.calories} calories and ${recipe.protein}g protein per serving. Check ingredient packaging for allergens.`;

  const ingredientsTitle = document.createElement('h4');
  ingredientsTitle.textContent = 'Ingredients';

  const ingredients = document.createElement('ul');

  recipe.ingredients.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    ingredients.append(li);
  });

  const stepsTitle = document.createElement('h4');
  stepsTitle.textContent = 'Instructions';

  const steps = document.createElement('ol');

  recipe.steps.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    steps.append(li);
  });

  detail.append(
    title,
    intro,
    ingredientsTitle,
    ingredients,
    stepsTitle,
    steps
  );

  detail.hidden = false;
  detail.focus();
}

// Load recipe data from the JSON file
async function loadRecipes() {
  document.querySelector('#meal-status').textContent = 'Loading recipes…';

  try {
    const response = await fetch('data/recipes.json');

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    recipes = await response.json();

    if (!Array.isArray(recipes)) {
      throw new Error('Recipe data is invalid');
    }

    renderMeals();
  } catch (error) {
    console.error('Recipe loading failed:', error);

    document.querySelector('#meal-status').textContent =
      'Could not load recipes. Open this project with VS Code Live Server and try again.';
  }
}

// Save the user's food preferences
profileForm.addEventListener('submit', event => {
  event.preventDefault();

  localStorage.setItem(
    'nutriplan-profile',
    JSON.stringify(getProfile())
  );

  document.querySelector('#profile-status').textContent =
    'Preferences saved in this browser.';

  if (recipes.length) {
    renderMeals();
  }
});

// Save optional bloodwork notes
bloodForm.addEventListener('submit', event => {
  event.preventDefault();

  const vitaminD = document.querySelector('#vitamin-d').value;
  const hemoglobin = document.querySelector('#hemoglobin').value;

  localStorage.setItem(
    'nutriplan-bloodwork',
    JSON.stringify({ vitaminD, hemoglobin })
  );

  document.querySelector('#blood-status').textContent =
    'Notes saved in this browser. Lab values are not used to diagnose or select meals.';
});

// Find matching meals when the button is clicked
document.querySelector('#find-meals').addEventListener('click', () => {
  if (recipes.length) {
    renderMeals();
  } else {
    loadRecipes();
  }
});

// Reset the user's preferences
document.querySelector('#reset').addEventListener('click', () => {
  setProfile(defaultProfile);
  localStorage.removeItem('nutriplan-profile');

  document.querySelector('#profile-status').textContent = 'Filters reset.';

  if (recipes.length) {
    renderMeals();
  }
});

// Restore previously saved information
try {
  const saved = JSON.parse(
    localStorage.getItem('nutriplan-profile') || 'null'
  );

  if (saved) {
    setProfile(saved);
  }

  const labs = JSON.parse(
    localStorage.getItem('nutriplan-bloodwork') || 'null'
  );

  if (labs) {
    document.querySelector('#vitamin-d').value = labs.vitaminD || '';
    document.querySelector('#hemoglobin').value = labs.hemoglobin || '';
  }
} catch (error) {
  console.warn('Could not restore saved data:', error);
}

// Load recipes when the page opens
loadRecipes();
