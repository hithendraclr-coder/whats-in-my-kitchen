const ingredients = [
  {id:"egg",name:"Egg",image:"assets/egg.jpg"},{id:"onion",name:"Onion",image:"assets/onion.jpg"},{id:"tomato",name:"Tomato",image:"assets/tomato.jpg"},{id:"rice",name:"Rice",image:"assets/rice.jpg"},{id:"potato",name:"Potato",image:"assets/potato.jpg"},
  {id:"bread",name:"Bread",image:"assets/bread.jpg"},{id:"cheese",name:"Cheese",image:"assets/cheese.jpg"},{id:"milk",name:"Milk",image:"assets/milk.jpg"},{id:"chicken",name:"Chicken",image:"assets/chicken.jpg"},{id:"spinach",name:"Spinach",image:"assets/spinach.jpg"},
  {id:"garlic",name:"Garlic",image:"assets/garlic.jpg"},{id:"capsicum",name:"Capsicum",image:"assets/capsicum.jpg"},{id:"carrot",name:"Carrot",image:"assets/carrot.jpg"},{id:"peas",name:"Green peas",image:"assets/peas.jpg"},{id:"noodles",name:"Noodles",image:"assets/noodles.jpg"},
  {id:"flour",name:"Wheat flour",image:"assets/flour.jpg"},{id:"curd",name:"Curd",image:"assets/curd.jpg"},{id:"lemon",name:"Lemon",image:"assets/lemon.jpg"},{id:"cucumber",name:"Cucumber",image:"assets/cucumber.jpg"},{id:"corn",name:"Corn",image:"assets/corn.jpg"}
];

const recipes = [
 {id:"omelette",name:"Garden Veggie Omelette",time:10,category:"Breakfast",desc:"A fluffy, colorful omelette packed with everyday vegetables.",ingredients:["egg","onion","tomato","capsicum"],items:["2 eggs","¼ onion, chopped","½ tomato, chopped","¼ capsicum","Salt and pepper","1 tsp oil"],steps:["Whisk eggs with salt and pepper in a bowl.","Heat oil in a pan. Sauté onion, tomato and capsicum for 2 minutes.","Pour in the eggs and cook on low heat until nearly set.","Fold, cook for another minute and serve warm."],image:"https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80"},
 {id:"friedrice",name:"Quick Veg Fried Rice",time:15,category:"Lunch",desc:"A speedy one-pan favorite that turns leftover rice into a meal.",ingredients:["rice","onion","carrot","peas","garlic"],items:["1½ cups cooked rice","½ onion, sliced","½ carrot, diced","¼ cup peas","2 garlic cloves, minced","1 tbsp oil, salt and pepper"],steps:["Heat oil in a wide pan and sauté garlic and onion.","Add carrot and peas; stir-fry for 3–4 minutes.","Add cooked rice, salt and pepper.","Toss on high heat for 2 minutes and serve."],image:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80"},
 {id:"toast",name:"Cheesy Tomato Toast",time:8,category:"Snack",desc:"Crispy toast with juicy tomato and melted cheese. Comfort in minutes.",ingredients:["bread","tomato","cheese","onion"],items:["2 bread slices","1 tomato, sliced","¼ onion, thinly sliced","½ cup grated cheese","Black pepper"],steps:["Place bread slices on a baking tray or pan.","Layer tomato, onion and grated cheese on top.","Sprinkle with black pepper.","Toast covered in a pan or under a grill until crisp and melty."],image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80"},
 {id:"potato",name:"Golden Garlic Potatoes",time:15,category:"Snack",desc:"Crispy-edged potatoes tossed with garlic and a squeeze of lemon.",ingredients:["potato","garlic","lemon","onion"],items:["2 medium potatoes, diced small","3 garlic cloves, chopped","½ onion, sliced","½ lemon","1 tbsp oil","Salt and chilli powder"],steps:["Boil diced potatoes for 5 minutes and drain.","Heat oil in a pan; add garlic and onion.","Add potatoes, salt and chilli powder. Cook until golden.","Finish with lemon juice and serve."],image:"https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=900&q=80"},
 {id:"noodles",name:"Colorful Veg Noodles",time:15,category:"Dinner",desc:"A quick, satisfying noodle bowl with crunchy vegetables.",ingredients:["noodles","carrot","capsicum","onion","garlic"],items:["1 pack noodles","½ carrot, thinly sliced","½ capsicum, sliced","½ onion, sliced","2 garlic cloves","1 tbsp soy sauce (optional)"],steps:["Cook noodles according to the packet and drain.","Heat oil in a pan; sauté garlic and onion.","Add carrot and capsicum; stir-fry until just tender.","Add noodles and soy sauce. Toss well and serve hot."],image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80"},
 {id:"tomatorice",name:"Homestyle Tomato Rice",time:15,category:"Lunch",desc:"Tangy, comforting tomato rice made with simple pantry staples.",ingredients:["rice","tomato","onion","garlic"],items:["1½ cups cooked rice","2 tomatoes, chopped","½ onion, chopped","2 garlic cloves","½ tsp chilli powder","Salt and oil"],steps:["Heat oil in a pan and sauté garlic and onion.","Add tomatoes, salt and chilli powder; cook until soft.","Add cooked rice and gently mix until coated.","Cook for 2 minutes and serve with curd."],image:"https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=80"},
 {id:"spinachEgg",name:"Spinach Egg Scramble",time:10,category:"Breakfast",desc:"A protein-rich, nourishing scramble for busy mornings.",ingredients:["egg","spinach","onion","tomato"],items:["2 eggs","1 cup spinach","¼ onion, chopped","½ tomato, chopped","Salt, pepper and oil"],steps:["Beat eggs with salt and pepper.","Sauté onion and tomato in a little oil.","Add spinach and cook until wilted.","Pour in eggs and gently scramble until just set."],image:"https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80"},
 {id:"chickenrice",name:"Simple Chicken Rice Bowl",time:25,category:"Dinner",desc:"A filling bowl with tender chicken and fluffy rice.",ingredients:["chicken","rice","onion","garlic","lemon"],items:["150 g boneless chicken, diced","1 cup cooked rice","½ onion, sliced","2 garlic cloves","½ lemon","Salt, pepper and oil"],steps:["Season chicken with salt and pepper.","Heat oil; cook chicken until fully cooked through.","Add garlic and onion; sauté until softened.","Serve over warm rice with a squeeze of lemon."],image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80"},
 {id:"pancake",name:"Easy Savory Pancakes",time:15,category:"Breakfast",desc:"Soft, golden pancakes with a little crunch from fresh vegetables.",ingredients:["flour","curd","onion","carrot"],items:["1 cup wheat flour","½ cup curd","½ onion, finely chopped","½ carrot, grated","Water as needed","Salt and oil"],steps:["Mix flour, curd, salt and enough water into a smooth batter.","Fold in onion and grated carrot.","Pour a small ladle onto a lightly oiled hot pan.","Cook both sides until golden and serve."],image:"https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=80"}
];

const selected = new Set();
let activeRecipe = null;
let favorites = loadFavorites();
const grid = document.getElementById("ingredientGrid");
const recipeGrid = document.getElementById("recipeGrid");
const search = document.getElementById("ingredientSearch");

function loadFavorites(){try{return JSON.parse(localStorage.getItem("pantry-favorites")||"[]")}catch{return []}}
function saveFavorites(){try{localStorage.setItem("pantry-favorites",JSON.stringify(favorites))}catch{showToast("Could not save in this browser.")}updateSavedCount()}
function updateSavedCount(){document.getElementById("savedCount").textContent=favorites.length}
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2200)}
function renderIngredients(filter=""){
 grid.innerHTML="";
 ingredients.filter(x=>x.name.toLowerCase().includes(filter.toLowerCase())).forEach(item=>{
  const b=document.createElement("button");b.type="button";b.className="ingredient-chip"+(selected.has(item.id)?" selected":"");b.setAttribute("aria-pressed",selected.has(item.id));
  b.innerHTML=`<img class="ingredient-thumb" src="${item.image}" alt="" loading="lazy"><span>${item.name}</span><span class="check">✓</span>`;
  b.addEventListener("click",()=>{selected.has(item.id)?selected.delete(item.id):selected.add(item.id);renderIngredients(search.value);updateSelection()});grid.appendChild(b);
 });
}
function updateSelection(){const n=selected.size;document.getElementById("selectedCount").textContent=`${n} ingredient${n===1?"":"s"} selected`;const names=[...selected].map(id=>ingredients.find(x=>x.id===id)?.name);document.getElementById("selectedSummary").textContent=n?names.slice(0,4).join(", ")+(n>4?` +${n-4} more`:""):"Pick a few ingredients to get started"}
function recipeScore(recipe){return recipe.ingredients.filter(x=>selected.has(x)).length}
function renderRecipes(list, title="Recipes you can make", subtitle="A little inspiration for your next meal."){
 document.getElementById("resultsTitle").textContent=title;document.getElementById("resultsSubtitle").textContent=subtitle;recipeGrid.innerHTML="";
 document.getElementById("emptyState").hidden=list.length>0;
 list.forEach(r=>{
  const score=selected.size?recipeScore(r):0;const card=document.createElement("article");card.className="recipe-card";
  card.innerHTML=`<div class="recipe-photo"><img src="${r.image}" alt="${r.name}" loading="lazy"><span class="time-pill">◷ ${r.time} min</span><button class="heart-btn ${favorites.includes(r.id)?"saved":""}" type="button" aria-label="${favorites.includes(r.id)?"Remove from":"Save"} favorites">${favorites.includes(r.id)?"♥":"♡"}</button></div><div class="recipe-info"><h3>${r.name}</h3><p>${r.desc}</p><div class="recipe-meta"><span class="match-label">${selected.size?`${score}/${r.ingredients.length} ingredients match`:r.category}</span><button class="view-recipe" type="button">View recipe →</button></div></div>`;
  card.querySelector(".heart-btn").addEventListener("click",()=>toggleFavorite(r.id));card.querySelector(".view-recipe").addEventListener("click",()=>openRecipe(r));card.querySelector(".recipe-photo img").addEventListener("error",e=>{e.currentTarget.style.display="none";e.currentTarget.parentElement.style.background="#e6eddf"});recipeGrid.appendChild(card);
 });
}
function findRecipes(){const max=document.getElementById("timeFilter").value;let list=recipes.filter(r=>(!max||max==="all"||r.time<=Number(max))&&(selected.size===0||recipeScore(r)>0));list.sort((a,b)=>recipeScore(b)-recipeScore(a)||a.time-b.time);renderRecipes(list,selected.size?"Your ingredient matches":"Quick recipe inspiration",selected.size?`Sorted by how many of your ingredients each recipe uses.`:"Choose ingredients above to get personalized matches.");document.getElementById("results").scrollIntoView({behavior:"smooth",block:"start"})}
function toggleFavorite(id){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];saveFavorites();if(activeRecipe&&activeRecipe.id===id)updateModalSave();findRecipesNoScroll();showToast(favorites.includes(id)?"Saved to your favorites":"Removed from favorites")}
function findRecipesNoScroll(){if(document.getElementById("showFavorites").dataset.active==="true"){showFavorites()}else{let max=document.getElementById("timeFilter").value;let list=recipes.filter(r=>(max==="all"||r.time<=Number(max))&&(selected.size===0||recipeScore(r)>0));list.sort((a,b)=>recipeScore(b)-recipeScore(a)||a.time-b.time);renderRecipes(list,selected.size?"Your ingredient matches":"Quick recipe inspiration",selected.size?"Sorted by ingredient matches.":"Choose ingredients above to get personalized matches.")}}
function showFavorites(){const btn=document.getElementById("showFavorites");const active=btn.dataset.active==="true";btn.dataset.active=active?"false":"true";if(!active){renderRecipes(recipes.filter(r=>favorites.includes(r.id)),"Your saved recipes","Your favorite ideas, all in one place.");document.getElementById("results").scrollIntoView({behavior:"smooth",block:"start"})}else{findRecipesNoScroll()}}
function openRecipe(r){activeRecipe=r;document.getElementById("modalImage").src=r.image;document.getElementById("modalImage").alt=r.name;document.getElementById("modalMeta").textContent=`${r.category}  ·  ${r.time} MINUTES`;document.getElementById("modalTitle").textContent=r.name;document.getElementById("modalDescription").textContent=r.desc;document.getElementById("modalIngredients").innerHTML=r.items.map(x=>`<li>${x}</li>`).join("");document.getElementById("modalSteps").innerHTML=r.steps.map(x=>`<li>${x}</li>`).join("");updateModalSave();document.getElementById("recipeModal").hidden=false;document.body.style.overflow="hidden"}
function updateModalSave(){const b=document.getElementById("modalSave");b.textContent=favorites.includes(activeRecipe.id)?"♥ Saved to favorites":"♡ Save this recipe"}
function closeModal(){document.getElementById("recipeModal").hidden=true;document.body.style.overflow=""}
search.addEventListener("input",()=>renderIngredients(search.value));
document.getElementById("clearIngredients").addEventListener("click",()=>{selected.clear();search.value="";renderIngredients();updateSelection();showToast("Selection cleared")});
document.getElementById("findRecipes").addEventListener("click",findRecipes);
document.getElementById("timeFilter").addEventListener("change",findRecipesNoScroll);
document.getElementById("showFavorites").addEventListener("click",showFavorites);
document.getElementById("closeModal").addEventListener("click",closeModal);
document.getElementById("recipeModal").addEventListener("click",e=>{if(e.target.id==="recipeModal")closeModal()});
document.getElementById("modalSave").addEventListener("click",()=>activeRecipe&&toggleFavorite(activeRecipe.id));
document.getElementById("resetSearch").addEventListener("click",()=>{selected.clear();search.value="";document.getElementById("timeFilter").value="all";document.getElementById("showFavorites").dataset.active="false";renderIngredients();updateSelection();findRecipesNoScroll()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

// Theme preference is remembered on this browser.
const themeToggle=document.getElementById("themeToggle");
function applyTheme(theme){document.body.dataset.theme=theme;themeToggle.innerHTML=theme==="dark"?"☀ <span>Light mode</span>":"☾ <span>Dark mode</span>";themeToggle.setAttribute("aria-label",theme==="dark"?"Switch to light mode":"Switch to dark mode");}
let savedTheme="light";try{savedTheme=localStorage.getItem("pantry-theme")||"light"}catch{}
applyTheme(savedTheme);
themeToggle.addEventListener("click",()=>{const next=document.body.dataset.theme==="dark"?"light":"dark";applyTheme(next);try{localStorage.setItem("pantry-theme",next)}catch{};});

// Pick a recipe from the current ingredient/time matches.
document.getElementById("surpriseMe").addEventListener("click",()=>{
 const max=document.getElementById("timeFilter").value;
 const choices=recipes.filter(r=>(max==="all"||r.time<=Number(max))&&(selected.size===0||recipeScore(r)>0));
 if(!choices.length){showToast("Try selecting a few more ingredients.");return;}
 const choice=choices[Math.floor(Math.random()*choices.length)];
 openRecipe(choice);
});
renderIngredients();updateSelection();updateSavedCount();renderRecipes(recipes,"Quick recipe inspiration","Choose ingredients above to get personalized matches.");
