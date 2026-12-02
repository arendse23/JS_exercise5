// TODO: Create a multiline string using template literals
let multilineString = `Hello,my name is Zena, 
I have a fat dog his name is 
Spike.`
console.log(multilineString);

// TODO: Create a function that uses template literals for HTML generation 
function generateHTML(lastName, age) {
    return `<h1>${lastName}</h1>
<p>${age}</p>`;
}
console.log(generateHTML("Adams", 30));

// TODO: Convert regular functions to arrow functions
function add(a, b) {
    return a + b;
}
const addArrow = (a, b) => a + b;

console.log(addArrow(5, 10));

// TODO: Use arrow functions with array methods
const numbers = [1, 20, 30, 46, 58, 100, 600];

const filteredNumbers = numbers.filter((number) => number > 90);
console.log(filteredNumbers);

const foundNumber = numbers.find((number) => number === 58);
console.log(foundNumber);

const reducedSum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 7);
console.log(reducedSum);

const items = ["beds", "chairs", "blankets","pillows"];

const filteredItems = items.filter((item) => item.includes("bed"));
console.log(filteredItems);

const foundItems = items.find((item) => item === "pillows");
console.log(foundItems);

const hasItems = items.some((item)=> item === "tables");
console.log(hasItems);