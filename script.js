const searchbox = document.querySelector('.search');
const button = document.querySelector('.but');
const rec = document.querySelector('.recipe');
const content = document.querySelector('.content');
const popup = document.querySelector('.recipe-popup');
const closeBtn = document.querySelector('.close-btn');

const getRandomRecipes = async () => {
    const numOfRecipes = 6; 
    const recipes = [];

    for (let i = 0; i < numOfRecipes; i++) {
        const url = 'https://www.themealdb.com/api/json/v1/1/random.php';
        
        try {
            const data = await fetch(url);
            if (!data.ok) throw new Error("Error fetching random recipes");

            const res = await data.json();
            if (res.meals) {
                recipes.push(res.meals[0]); 
            }
        } catch (error) {
            console.error("Error fetching random recipe:", error);
        }
    }

    
    displayRecipes(recipes);
};


const displayRecipes = (meals) => {
    if (meals.length === 0) {
        rec.innerHTML = "<h2>No recipes found!</h2>";
        return;
    }

    rec.innerHTML = ""; 

    meals.forEach(meal => {
        const cr = document.createElement('div');
        cr.classList.add('reci');
        cr.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <h3>${meal.strMeal}</h3>
            <p><span>Origin: ${meal.strArea} Dish</span></p>
            <p><span>Category: ${meal.strCategory} Dish</span></p>
        `;

        const btn = document.createElement('button');
        btn.textContent = "View Recipe";
        btn.addEventListener('click', () => {
            openRecipe(meal);
        });

        cr.appendChild(btn);
        rec.appendChild(cr);
    });
};


const openRecipe = (meal) => {
    let ingredientsList = "";
    
    for (let i = 1; i <= 20; i++) {
        let ingredient = meal[`strIngredient${i}`];
        if (ingredient && ingredient.trim() !== "") {
            ingredientsList += `<li>${ingredient}</li>`;
        }
    }

    content.innerHTML = `
        <h2>${meal.strMeal}</h2>
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" style="width: 100%; border-radius: 10px;">
        <p><strong>Origin:</strong> ${meal.strArea}</p>
        <p><strong>Category:</strong> ${meal.strCategory}</p>
        <p><strong>Instructions:</strong> ${meal.strInstructions}</p>
        <h2>Ingredients</h2> 
        <ul>${ingredientsList}</ul>
    `;
    
    popup.style.display = "flex";
};


closeBtn.addEventListener('click', () => {
    popup.style.display = "none";
});


button.addEventListener('click', (e) => {
    e.preventDefault();
    const input = searchbox.value.trim();
    if (input) {
        getData(input);
    } else {
        alert("Please enter a dish name!");
    }
});


const getData = async (srcs) => {
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${srcs}`;
    
    try {
        rec.innerHTML = "<h2>Fetching Recipes...</h2>";

        const data = await fetch(url);
        if (!data.ok) throw new Error("Error fetching data");

        const res = await data.json();
        rec.innerHTML = ""; 

        if (!res.meals) {
            rec.innerHTML = "<h2>No recipes found!</h2>";
            return;
        }

        res.meals.forEach(meal => {
            const cr = document.createElement('div');
            cr.classList.add('reci');
            cr.innerHTML = `
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h3>${meal.strMeal}</h3>
                <p><span>Origin: ${meal.strArea} Dish</span></p>
                <p><span>Category: ${meal.strCategory} Dish</span></p>
            `;

            const btn = document.createElement('button');
            btn.textContent = "View Recipe";
            btn.addEventListener('click', () => {
                openRecipe(meal);
            });

            cr.appendChild(btn);
            rec.appendChild(cr);
        });
    } catch (error) {
        rec.innerHTML = "<h2>Error fetching recipes!</h2>";
        console.error(error);
    }
};


window.onload = getRandomRecipes;
