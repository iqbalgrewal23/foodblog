// --- DATA ---
const recipes = [
    {
        id: 1,
        title: "Classic Tomato Pasta",
        category: "Italian",
        prepTime: "15 mins",
        cookTime: "20 mins",
        servings: "4",
        image: "https://placehold.co/600x400/a3e635/ffffff?text=Tomato+Pasta",
        description: "A timeless Italian classic, this simple yet flavorful pasta is perfect for a quick weeknight dinner.",
        ingredients: ["400g spaghetti", "2 tbsp olive oil", "2 cloves garlic, minced", "800g canned crushed tomatoes", "1 tsp dried oregano", "Handful of fresh basil leaves", "Salt and pepper to taste", "Parmesan cheese for serving"],
        instructions: ["Cook spaghetti according to package directions. Drain, reserving a cup of pasta water.", "While pasta is cooking, heat olive oil in a large skillet over medium heat. Add garlic and cook until fragrant, about 1 minute.", "Pour in the crushed tomatoes, add oregano, salt, and pepper. Bring to a simmer and cook for 10-15 minutes, stirring occasionally.", "Stir in the fresh basil.", "Add the cooked spaghetti to the sauce. Toss to coat, adding a splash of reserved pasta water if the sauce is too thick.", "Serve immediately with a generous sprinkle of Parmesan cheese."]
    },
    {
        id: 2,
        title: "Lemon Herb Roasted Chicken",
        category: "American",
        prepTime: "20 mins",
        cookTime: "1 hr 15 mins",
        servings: "4-6",
        image: "https://placehold.co/600x400/facc15/ffffff?text=Roast+Chicken",
        description: "Juicy, tender, and packed with the bright flavors of lemon and herbs. This roasted chicken is a guaranteed crowd-pleaser.",
        ingredients: ["1 whole chicken (about 1.5-2kg)", "1 large lemon", "4 sprigs of fresh rosemary", "4 sprigs of fresh thyme", "4 tbsp olive oil", "Salt and freshly ground black pepper"],
        instructions: ["Preheat oven to 200°C (400°F).", "Pat the chicken dry with paper towels. Rub it all over with olive oil, salt, and pepper.", "Cut the lemon in half. Stuff the chicken cavity with one half of the lemon, rosemary, and thyme sprigs.", "Place the chicken in a roasting pan. Squeeze the juice from the other lemon half over the chicken.", "Roast for 1 hour to 1 hour 15 minutes, or until the juices run clear when a thigh is pierced.", "Let the chicken rest for 10 minutes before carving. Serve with pan juices."]
    },
    {
        id: 3,
        title: "Spicy Thai Green Curry",
        category: "Thai",
        prepTime: "15 mins",
        cookTime: "25 mins",
        servings: "4",
        image: "https://placehold.co/600x400/22c55e/ffffff?text=Green+Curry",
        description: "A fragrant and creamy Thai green curry that's surprisingly easy to make at home. Adjust the spice to your liking!",
        ingredients: ["500g chicken breast, cubed", "2 tbsp green curry paste", "400ml coconut milk", "1 cup chicken broth", "1 red bell pepper, sliced", "1 cup bamboo shoots, drained", "1 tbsp fish sauce", "1 tsp sugar", "Fresh basil leaves for garnish", "Jasmine rice for serving"],
        instructions: ["In a large pot or wok, heat a few tablespoons of the thick part of the coconut milk over medium heat.", "Add the green curry paste and cook for 2 minutes until fragrant.", "Add the chicken and cook until lightly browned.", "Pour in the rest of the coconut milk and the chicken broth. Bring to a simmer.", "Add the bell pepper and bamboo shoots. Cook for 5-7 minutes, until vegetables are tender-crisp.", "Stir in the fish sauce and sugar.", "Serve hot over jasmine rice, garnished with fresh basil leaves."]
    },
    {
        id: 4,
        title: "Chocolate Avocado Mousse",
        category: "Dessert",
        prepTime: "10 mins",
        cookTime: "0 mins",
        servings: "2",
        image: "https://placehold.co/600x400/7c3aed/ffffff?text=Choco+Mousse",
        description: "A rich, creamy, and surprisingly healthy dessert! The avocado provides a silky texture without any of the guilt.",
        ingredients: ["2 ripe avocados, pitted and scooped", "1/2 cup unsweetened cocoa powder", "1/2 cup maple syrup or honey", "1/4 cup almond milk (or any milk)", "1 tsp vanilla extract", "Pinch of salt"],
        instructions: ["Combine all ingredients in a high-speed blender or food processor.", "Blend until completely smooth and creamy, scraping down the sides as needed.", "Taste and adjust sweetness if necessary.", "Divide the mousse between two serving dishes.", "Chill in the refrigerator for at least 30 minutes to an hour to set.", "Garnish with fresh berries, chocolate shavings, or mint before serving."]
    }
];

// --- DOM ELEMENTS ---
const recipeGrid = document.getElementById('recipe-grid');
const searchInput = document.getElementById('searchInput');
const noResultsDiv = document.getElementById('no-results');
const modal = document.getElementById('recipeModal');
const modalContent = document.getElementById('modalContent');
const pageContents = document.querySelectorAll('.page-content');
const navLinks = document.querySelectorAll('.nav-link, .logo');

// --- PAGE NAVIGATION ---
const switchPage = (pageId) => {
    // Treat 'recipes' page as 'home'
    const targetId = pageId === 'recipes' ? 'home' : pageId;
    const targetPageId = `${targetId}-page`;
    
    // Hide all pages
    pageContents.forEach(page => page.classList.add('hidden'));
    
    // Show the target page
    const targetPage = document.getElementById(targetPageId);
    if(targetPage) {
        targetPage.classList.remove('hidden');
    }
    
    // Update active nav link
    navLinks.forEach(link => {
        const linkPage = link.dataset.page;
        const isHomePage = targetId === 'home' && (linkPage === 'home' || linkPage === 'recipes');
        if (linkPage === targetId || isHomePage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
};

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        switchPage(link.dataset.page);
    });
});

// --- RECIPE DISPLAY & FILTERING ---
const displayRecipes = (filteredRecipes) => {
    if (!recipeGrid) return; // Don't run on pages without the grid
    recipeGrid.innerHTML = '';
    noResultsDiv.classList.toggle('hidden', filteredRecipes.length > 0);

    filteredRecipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <div class="recipe-card-content">
                <span class="recipe-card-category">${recipe.category}</span>
                <h3 class="recipe-card-title font-serif">${recipe.title}</h3>
                <p class="recipe-card-description">${recipe.description.substring(0, 100)}...</p>
                <div class="recipe-card-meta">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span>${recipe.prepTime} Prep</span>
                    <span class="separator">|</span>
                    <span>${recipe.cookTime} Cook</span>
                </div>
            </div>
        `;
        card.addEventListener('click', () => openModal(recipe));
        recipeGrid.appendChild(card);
    });
};

if (searchInput) {
    searchInput.addEventListener('keyup', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredRecipes = recipes.filter(recipe => 
            recipe.title.toLowerCase().includes(searchTerm) || 
            recipe.category.toLowerCase().includes(searchTerm) ||
            recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm))
        );
        displayRecipes(filteredRecipes);
    });
}


// --- MODAL LOGIC ---
const openModal = (recipe) => {
    modalContent.innerHTML = `
        <div class="modal-header">
            <img src="${recipe.image}" alt="${recipe.title}">
            <button id="closeModalBtn">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
        <div class="modal-body">
            <span class="modal-category">${recipe.category}</span>
            <h2 class="modal-title font-serif">${recipe.title}</h2>
            <p class="modal-description">${recipe.description}</p>
            <div class="modal-meta">
                <div class="meta-item"><p>Prep Time</p><p>${recipe.prepTime}</p></div>
                <div class="meta-item"><p>Cook Time</p><p>${recipe.cookTime}</p></div>
                <div class="meta-item"><p>Servings</p><p>${recipe.servings}</p></div>
            </div>
            <div class="modal-details">
                <div><h4>Ingredients</h4><ul>${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}</ul></div>
                <div><h4>Instructions</h4><ol>${recipe.instructions.map(step => `<li>${step}</li>`).join('')}</ol></div>
            </div>
        </div>
    `;
    modal.classList.remove('hidden');
    modalContent.classList.remove('modal-leave');
    modalContent.classList.add('modal-enter');
    
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
};

const closeModal = () => {
    modalContent.classList.add('modal-leave');
    modalContent.classList.remove('modal-enter');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300); // Wait for animation to finish
};

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
});

// --- INITIALIZATION ---
const initialize = () => {
    // Initial display only happens if the recipe grid exists on the page
    if (recipeGrid) {
      displayRecipes(recipes);
    }
    switchPage('home'); // Start on the home page
};

initialize();
