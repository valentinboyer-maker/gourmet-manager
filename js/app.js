// Gourmet Manager — gestion des recettes côté client (prototype statique)
// Les données vivent en mémoire : aucune base de données dans ce prototype front.

// Trois recettes de démonstration au chargement de la page
const recipes = [
  {
    title: "Soupe à l'oignon",
    category: "Entrée",
    description:
      "Soupe chaude aux oignons caramélisés, bouillon de bœuf, gratinée au fromage.",
    ingredients: ["4 oignons", "1 L de bouillon de bœuf", "100 g de gruyère", "2 tranches de pain"],
  },
  {
    title: "Bœuf Bourguignon",
    category: "Plat",
    description: "Bœuf mijoté dans du vin rouge avec lardons et légumes.",
    ingredients: ["800 g de bœuf", "50 cl de vin rouge", "200 g de lardons", "Carottes", "Oignons"],
  },
  {
    title: "Tarte Tatin",
    category: "Dessert",
    description: "Tarte aux pommes caramélisées renversée, servie tiède.",
    ingredients: ["6 pommes Golden", "150 g de sucre", "80 g de beurre", "1 pâte feuilletée"],
  },
];

// Références aux éléments du DOM réutilisés
const recipeListElement = document.getElementById("recipe-list");
const recipeForm = document.getElementById("recipe-form");
const ingredientsWrapper = document.getElementById("ingredients-wrapper");
const addIngredientButton = document.getElementById("add-ingredient-btn");
const toast = document.getElementById("toast");

// Construit et affiche la liste des recettes dans la page
function renderRecipes() {
  if (recipes.length === 0) {
    recipeListElement.innerHTML = "<li class='empty-message'>Aucune recette pour le moment.</li>";
    return;
  }

  recipeListElement.innerHTML = recipes
    .map((recipe, index) => {
      const ingredientsList = recipe.ingredients
        .map((ingredient) => `<li>${ingredient}</li>`)
        .join("");

      return `
        <li class="recipe-item">
          <div class="recipe-header" data-recipe-index="${index}">
            <span class="recipe-title">${recipe.title}</span>
            <span class="recipe-category">${recipe.category}</span>
          </div>
          <div class="recipe-detail" id="recipe-detail-${index}">
            <p><strong>Description :</strong> ${recipe.description}</p>
            <p><strong>Ingrédients :</strong></p>
            <ul>${ingredientsList}</ul>
          </div>
        </li>
      `;
    })
    .join("");
}

// Affiche ou masque le détail d'une recette au clic sur son titre.
// On écoute la liste entière (délégation) plutôt que chaque recette individuellement.
recipeListElement.addEventListener("click", (event) => {
  const header = event.target.closest(".recipe-header");
  if (!header) {
    return;
  }
  const index = header.dataset.recipeIndex;
  const detail = document.getElementById(`recipe-detail-${index}`);
  detail.classList.toggle("is-open");
});

// Ajoute dynamiquement un champ d'ingrédient, avec son bouton de suppression
addIngredientButton.addEventListener("click", () => {
  const field = document.createElement("div");
  field.className = "ingredient-field";
  field.innerHTML = `
    <input type="text" placeholder="Ex : 100 g de beurre" />
    <button type="button" class="btn-remove-ingredient" aria-label="Retirer l'ingrédient">×</button>
  `;
  field.querySelector(".btn-remove-ingredient").addEventListener("click", () => {
    field.remove();
  });
  ingredientsWrapper.appendChild(field);
  field.querySelector("input").focus();
});

// Soumission du formulaire : valide les champs puis crée la recette
recipeForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const category = document.getElementById("category").value;
  const ingredients = Array.from(ingredientsWrapper.querySelectorAll("input"))
    .map((input) => input.value.trim())
    .filter((value) => value !== "");

  if (!title || !description || !category || ingredients.length === 0) {
    alert("Merci de remplir tous les champs avant de valider.");
    return;
  }

  recipes.push({ title, description, category, ingredients });
  renderRecipes();
  showToast();
  recipeForm.reset();
  resetIngredientFields();
});

// Affiche une notification temporaire pendant trois secondes
function showToast() {
  toast.classList.add("is-visible");
  setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

// Remet la zone des ingrédients à un seul champ vide après un ajout
function resetIngredientFields() {
  ingredientsWrapper.innerHTML = `
    <div class="ingredient-field">
      <input type="text" placeholder="Ex : 200 g de farine" />
    </div>
  `;
}

// Affichage initial des recettes de démonstration
renderRecipes();
