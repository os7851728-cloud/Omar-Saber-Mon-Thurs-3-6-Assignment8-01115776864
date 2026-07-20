var recipes = [
  {
    box: "image/photo-1568901346375-23c9450c58cd.jpg",
    title: "Easy",
    category: "Asian",
    type: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    step1: "500g ground beef",
    step2: "8 taco shells",
    step3: "1 onion, diced",
    step4: "2 tablespoons taco seasoning",
    step5: "Shredded lettuce",
    step6: "Diced tomatoes",
    step7: "Shredded cheddar cheese",
    prep: "Sour cream",
    cook: "Salsa",
  },
  {
    box: "image/photo-1601050690597-df0568f70950.jpg",

    title: "Intermediate",
    category: "Mediterranean",
    type: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    step1: "3 large eggplants, sliced",
    step2: "500g ground lamb",
    step3: "400g canned tomatoes",
    step4: "1 onion, diced",
    step5: "3 cloves garlic, minced",
    step6: "500ml béchamel sauce",
    step7: "100g parmesan cheese",
    prep: "Cinnamon and oregano",
    cook: "Olive oil",
  },

  {
    box: "image/photo-1585032226651-759b368d7246.jpg",
    title: "Easy",
    category: "Asian",
    type: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    step1: "2 potatoes, cubed",
    step2: "1 cauliflower, florets",
    step3: "2 carrots, sliced",
    step4: "1 can chickpeas",
    step5: "400ml coconut milk",
    step6: "3 tablespoons curry powder",
    step7: "1 onion, diced",
    prep: "3 cloves garlic, minced",
    cook: "Fresh spinach",
  },
  {
    box: "image/photo-1546069901-eacef0df6022.jpg",
    title: "Easy",
    category: "Asian",
    type: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    step1: "400g chicken thighs, sliced",
    step2: "1/2 cup teriyaki sauce",
    step3: "2 cups cooked rice",
    step4: "1 broccoli head, florets",
    step5: "1 carrot, julienned",
    step6: "Sesame seeds",
    step7: "Green onions, sliced",
    prep: "1 tablespoon sesame oil",
    cook: "Fresh spinach",
  },

  {
    box: "image/photo-1633504581786-316c8002b1b9.jpg",
    title: "Easy",
    category: "Seafood",
    type: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    step1: "400g large shrimp, peeled",
    step2: "300g linguine pasta",
    step3: "6 cloves garlic, minced",
    step4: "1/2 cup white wine",
    step5: "4 tablespoons butter",
    step6: "2 tablespoons olive oil",
    step7: "Fresh parsley, chopped",
    prep: "Lemon juice and zest",
    cook: "Red pepper flakes",
  },

  {
    box: "image/photo-1455619452474-d2be8b1e70cd.jpg",
    title: "Intermediate",
    category: "Asian",
    type: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    step1: "2 tablespoons green curry paste",
    step2: "400ml coconut milk",
    step3: "300g chicken breast, sliced",
    step4: "1 red bell pepper, sliced",
    step5: "100g green beans",
    step6: "1 eggplant, cubed",
    step7: "2 tablespoons fish sauce",
    prep: "1 tablespoon palm sugar",
    cook: "Fresh Thai basil leaves",
  },

  {
    box: "image/photo-1546069901-ba9599a7e63c.jpg",
    title: "Easy",
    category: "Mediterranean",
    type: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    step1: "1 cup quinoa",
    step2: "Cherry tomatoes, halved",
    step3: "Cucumber, diced",
    step4: "Red onion, sliced",
    step5: "Kalamata olives",
    step6: "Feta cheese, crumbled",
    step7: "Fresh parsley",
    prep: "Tahini dressing",
    cook: "tomatoes Fresh",
  },
];

function showRecipe() {
  var mail = Math.floor(Math.random() * recipes.length);
  var recipes2 = recipes[mail];

  var box = document.getElementById("box");
  box.style.backgroundImage = `url(${recipes2.box})`;

  document.getElementById("title").textContent = recipes2.title;
  document.getElementById("description").textContent = recipes2.description;

  document.getElementById("step1").textContent = recipes2.step1;
  document.getElementById("step2").textContent = recipes2.step2;
  document.getElementById("step3").textContent = recipes2.step3;
  document.getElementById("step4").textContent = recipes2.step4;
  document.getElementById("step5").textContent = recipes2.step5;
  document.getElementById("step6").textContent = recipes2.step6;
  document.getElementById("step7").textContent = recipes2.step7;
  document.getElementById("prep").textContent = recipes2.prep;
  document.getElementById("type").textContent = recipes2.type;
  document.getElementById("cook").textContent = recipes2.cook;
  document.getElementById("category").textContent = recipes2.category;
}
