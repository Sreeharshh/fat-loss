const vegBreakfasts = [
    "Puttu with Kadala Curry (1 cup)",
    "Idiyappam with Vegetable Stew (3 nos)",
    "Appam with Veg Kurma (2 nos)",
    "Dosa with Sambar & Coconut Chutney (2 nos)",
    "Upma with Mixed Vegetables (1 cup)",
    "Oats Porridge with Milk & Fruits (1 bowl)"
];

const nonVegBreakfasts = [
    "Puttu with Egg Roast (1 cup + 1 egg)",
    "Appam with Egg Curry (2 nos)",
    "Idiyappam with Egg Stew (3 nos + 1 egg)",
    "Dosa with Chicken Curry (2 nos + small portion)",
    "Boiled Eggs (2) with Whole Wheat Bread (2 slices)"
];

const vegLunches = [
    "Kerala Matta Rice (1/2 cup), Sambar, Thoran (Cabbage/Carrot), Moru Curry",
    "Brown Rice (1/2 cup), Dal Curry, Avial, Pappadam (roasted)",
    "Chapati (2), Paneer Butter Masala (Kerala style), Cucumber Salad",
    "Matta Rice (1/2 cup), Pulissery, Mezhukkupuratti (Beans/Kovakka)"
];

const nonVegLunches = [
    "Matta Rice (1/2 cup), Kerala Fish Curry (Meen Mulakittathu), Thoran",
    "Brown Rice (1/2 cup), Chicken Curry (Nadan), Cucumber Salad",
    "Chapati (2), Beef Roast (Lean, limited portion), Mixed Veg Salad",
    "Matta Rice (1/2 cup), Prawns Roast, Moru Curry, Cabbage Thoran"
];

const vegDinners = [
    "Chapati (2) with Mixed Veg Curry",
    "Oats Upma with Lots of Veggies",
    "Wheat Dosa (2) with Tomato Chutney",
    "Kanji (Rice Gruel) with Cherupayar (Green Gram) & Chammanthi"
];

const nonVegDinners = [
    "Chapati (2) with Chicken Stew",
    "Grilled Fish with Sautéed Vegetables",
    "Appam (2) with Chicken Mappas",
    "Wheat Dosa (2) with Egg Roast"
];

const vegGroceries = [
    "Matta Rice / Brown Rice",
    "Whole Wheat Atta",
    "Puttu Podi & Appam Podi",
    "Oats",
    "Toor Dal (Sambar Dal)",
    "Green Gram (Cherupayar)",
    "Mixed Vegetables (Carrot, Beans, Cabbage, Kovakka)",
    "Cucumber, Onions & Tomatoes",
    "Coconut (grated & oil)",
    "Spices (Turmeric, Chilli, Coriander)",
    "Fresh Fruits (Banana, Apple, Papaya)",
    "Paneer"
];

const nonVegGroceries = [
    "Chicken Breast / Lean Chicken",
    "Fresh Fish (Mackerel, Sardines, Seer Fish)",
    "Eggs (1-2 dozen)",
    "Lean Beef (optional)"
];

function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

document.getElementById('diet-form').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get input values
    const age = parseInt(document.getElementById('age').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const activityMultiplier = parseFloat(document.getElementById('activity').value);
    const preference = document.getElementById('preference').value;
    const deficit = parseInt(document.getElementById('speed').value);

    // Calculate BMR (Mifflin-St Jeor)
    // Assuming male for simplicity, or taking an average. 
    // M: 10*W + 6.25*H - 5*A + 5
    // F: 10*W + 6.25*H - 5*A - 161
    // Simplified Average without height: 10 * weight + 900 - 5 * age
    const bmr = (10 * weight) + 900 - (5 * age); 
    
    // TDEE
    const tdee = bmr * activityMultiplier;

    // Fat Loss Target
    let targetCalories = Math.round(tdee - deficit);
    
    // Safety floor
    if (targetCalories < 1200) targetCalories = 1200;

    // Macros Calculation
    const proteinTarget = Math.round(weight * 1.8);
    const fatsTarget = Math.round(weight * 0.8);
    const proteinCals = proteinTarget * 4;
    const fatsCals = fatsTarget * 9;
    let carbsTarget = Math.round((targetCalories - proteinCals - fatsCals) / 4);
    if (carbsTarget < 50) carbsTarget = 50; // Safety floor for carbs

    // Water Intake (liters)
    const waterIntake = (weight * 0.033).toFixed(1);

    // Update UI
    document.getElementById('cal-result').textContent = targetCalories;
    document.getElementById('protein-result').textContent = proteinTarget;
    document.getElementById('fats-result').textContent = fatsTarget;
    document.getElementById('carbs-result').textContent = carbsTarget;
    document.getElementById('water-result').textContent = waterIntake;

    // Generate Daily Blueprint and Grocery List
    generateDailyBlueprint(preference, targetCalories, proteinTarget);
    generateGroceryList(preference);

    // Show Results, Hide Form
    document.getElementById('form-section').classList.add('hidden');
    document.getElementById('result-section').classList.remove('hidden');
    document.getElementById('result-section').classList.add('fade-in');
});

function generateDailyBlueprint(preference, targetCalories, proteinTarget) {
    const blueprintBody = document.getElementById('daily-blueprint-body');
    blueprintBody.innerHTML = '';
    
    const snacks = ['Roasted Makhana (1 cup)', 'Boiled Chana (1/2 cup) & Tea', 'Handful of Almonds & Apple', 'Protein Shake (1 scoop)'];

    const meals = [
        { timing: '08:00 AM', name: 'Breakfast', calPct: 0.25, proPct: 0.25, options: preference === 'veg' ? vegBreakfasts : [...vegBreakfasts, ...nonVegBreakfasts] },
        { timing: '01:00 PM', name: 'Lunch', calPct: 0.35, proPct: 0.35, options: preference === 'veg' ? vegLunches : [...vegLunches, ...nonVegLunches] },
        { timing: '04:30 PM', name: 'Snack', calPct: 0.10, proPct: 0.10, options: snacks },
        { timing: '07:30 PM', name: 'Dinner', calPct: 0.30, proPct: 0.30, options: preference === 'veg' ? vegDinners : [...vegDinners, ...nonVegDinners] }
    ];

    meals.forEach(meal => {
        const suggestion = getRandomItem(meal.options);
        const mealCals = Math.round(targetCalories * meal.calPct);
        const mealPro = Math.round(proteinTarget * meal.proPct);
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="color: var(--primary);">${meal.timing}</td>
            <td><strong>${meal.name}</strong></td>
            <td>${suggestion}</td>
            <td>~${mealCals} kcal</td>
            <td>~${mealPro}g</td>
        `;
        blueprintBody.appendChild(tr);
    });
}

function generateGroceryList(preference) {
    const groceryListDiv = document.getElementById('grocery-list');
    groceryListDiv.innerHTML = '';
    
    let items = [...vegGroceries];
    if (preference === 'nonveg') {
        items = [...items, ...nonVegGroceries];
    }
    
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'grocery-item';
        div.textContent = item;
        groceryListDiv.appendChild(div);
    });
}

document.getElementById('reset-btn').addEventListener('click', function() {
    document.getElementById('result-section').classList.add('hidden');
    document.getElementById('result-section').classList.remove('fade-in');
    document.getElementById('form-section').classList.remove('hidden');
    document.getElementById('form-section').classList.add('fade-in');
    
    // Optional: reset form
    // document.getElementById('diet-form').reset();
});
