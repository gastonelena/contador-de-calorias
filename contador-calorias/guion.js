const calorieCounter = document.getElementById('calorie-counter');

const budgetNumberInput = document.getElementById('budget');
const entryDropdown = document.getElementById('entry-dropdown');

const addEntryButton = document.getElementById('add-entry');
const clearButton = document.getElementById('clear');
const output = document.getElementById('output');

console.log(calorieCounter, budgetNumberInput, entryDropdown, addEntryButton, clearButton, output);
let isError = false;
 const regex = /[+\-\s]/g;
  const cleanStr = str.replace(regex, '');
    console.log("Cadena original:", str);
  console.log("Cadena limpia:", cleanStr);

  return cleanStr;

console.log(cleanInputString("+-99"));
function isInvalidInput(str) {
  const regex = /\d+e\d+/i;
   return str.match(regex);
} 
console.log(isInvalidInput("1e3"));
console.log(isInvalidInput("10"));

console.log(entryDropdown.value);


function addEntry() {
  const targetInputContainer = document.querySelector(
    `#${entryDropdown.value} .input-container`
  );

  const entryNumber = targetInputContainer.querySelectorAll('input[type="text"]').length + 1;

  const HTMLString = `
    <label for="${entryDropdown.value}-${entryNumber}-name">
      Entrada ${entryNumber} Nombre
    </label>
    <input
      type="text"
      id="${entryDropdown.value}-${entryNumber}-name"
      placeholder="Nombre"
    >
    <label for="${entryDropdown.value}-${entryNumber}-calories">
      Entrada ${entryNumber} Calorías
    </label>
    <input
      type="number"
      id="${entryDropdown.value}-${entryNumber}-calories"
      placeholder="Calorías"
      min="0"
    >
  `;

  targetInputContainer.insertAdjacentHTML("beforeend", HTMLString);
}

addEntryButton.addEventListener("click", addEntry);
function getCaloriesFromInputs(list) {
  let calories = 0;

  for (const item of list) {
    const currVal = cleanInputString(item.value);
    const invalidInputMatch = isInvalidInput(currVal);

    if (invalidInputMatch) {
      alert(`Entrada no válida: ${invalidInputMatch[0]}`);
      isError = true;
      return null;
    }

    calories += Number(currVal);
  }

  return calories;
}
function calculateCalories(e) {
  e.preventDefault();
  isError = false;

  const breakfastNumberInputs = document.querySelectorAll("#breakfast input[type='number']");
  const lunchNumberInputs = document.querySelectorAll("#lunch input[type='number']");
  const dinnerNumberInputs = document.querySelectorAll("#dinner input[type='number']");
  const snacksNumberInputs = document.querySelectorAll("#snacks input[type='number']");
  const exerciseNumberInputs = document.querySelectorAll("#exercise input[type='number']");

  const breakfastCalories = getCaloriesFromInputs(breakfastNumberInputs);
  const lunchCalories = getCaloriesFromInputs(lunchNumberInputs);
  const dinnerCalories = getCaloriesFromInputs(dinnerNumberInputs);
  const snacksCalories = getCaloriesFromInputs(snacksNumberInputs);
  const exerciseCalories = getCaloriesFromInputs(exerciseNumberInputs);

  const budgetCalories = getCaloriesFromInputs([budgetNumberInput]);

  if (isError) return;

  const consumedCalories = breakfastCalories + lunchCalories + dinnerCalories + snacksCalories;
  const remainingCalories = budgetCalories - consumedCalories + exerciseCalories;

  const surplusOrDeficit = remainingCalories < 0 ? "Superávit" : "Déficit";

  output.innerHTML = `
    <span class="${surplusOrDeficit.toLowerCase()}">
      ${Math.abs(remainingCalories)} Calorías ${surplusOrDeficit}
    </span>
    <hr>
    <p>${budgetCalories} Calorías Presupuestadas</p>
    <p>${consumedCalories} Calorías Consumidas</p>
    <p>${exerciseCalories} Calorías Quemadas</p>
  `;
  output.classList.remove("hide");
}
calorieCounter.addEventListener("submit", calculateCalories);
function clearForm() {
  const inputContainers = Array.from(document.querySelectorAll('.input-container'));

  for (const container of inputContainers) {
    container.innerHTML = "";
  }

  budgetNumberInput.value = "";
  output.innerText = "";
  output.classList.add("hide");
}
clearButton.addEventListener("click", clearForm);
