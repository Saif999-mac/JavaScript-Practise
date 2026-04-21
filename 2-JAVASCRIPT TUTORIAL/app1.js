// array and for loop

const names = ["anna", "susy", "bob"];
const lastName = "shakeandbake";
let newArray = [];

// for loop
for (let i = 0; i < names.length; i++) {
  console.log(i);
  console.log(names[i]);
  const fullName = `${names[i]} ${lastName}`;
  newArray.push(fullName);
}
console.log(names);
console.log(newArray);

// functions, return, if, arrays, for loop

const gas = [20, 40, 100, 30];
const food = [10, 40, 50];

function calculateTotal(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  if (total > 100) {
    console.log(`Whoa! You are spending way too much`);
    return total;
  }
  console.log(`You are good total is less than 100`);
  return total;
}
const gasTotal = calculateTotal(gas);
const foodTotal = calculateTotal(food);
const randomTotal = calculateTotal([200, 4000, 500, 1]);

console.log({
  gas: gasTotal,
  food: foodTotal,
  random: randomTotal,
});
// Reference vs Value
// when assigning P.D type value to variable ,changes made diectly to that value,without affecting original value
// when non-assigning P.D type value to variable its done by reference any change will affect all references
const number = 1;
let number2 = number;
number2 = 7;
console.log(`the first value is ${number}`);
console.log(`the second value is ${number2}`);

let person = { name: "bob" };
let person2 = { ...person };
person2.name = "susy";
console.log(`the name of first peron is ${person.name}`);
console.log(`the name of second peron is ${person2.name}`);

// truthy and Falsy
// "", ', ``,0,-0,NaN, false, null, undefined

const bool1 = true;
const bool2 = 2 > 1;

const text = "";

if (text) {
  console.log("hey the value is Truthy");
} else {
  console.log("hey the value is Falsy");
}

// ternary operator

const value = 1 < 0;
value ? console.log("value is true") : console.log("value is false");

// global scope vs local scope
// any variable outside code block{} is said to be in Global scope
// can be access anywhere in program
let name = "bobo";
name = "peter";

function calculate() {
  becomesGlobal = "global variable";
  console.log(name);
  name = "orange";
  function inner() {
    name = "inner name value";
    console.log(`this is from inner function ${name}`);
  }
  inner();
}
calculate();
console.log(becomesGlobal);

if (true) {
  console.log(name);
  name = "pants";
}
{
  const name = "john";
  const special = "special";
}
console.log(`my name is ${name} and I'm awesome`);

// variable lookup
// {} - code block
const globalNumber = 5;

function add(num1, num2) {
  const globalNumber = 20;
  const result = num1 + num2 + globalNumber;
  function multiply() {
    const globalNumber = 100;
    const multiplyResult = result * globalNumber;
    console.log(multiplyResult);
  }
  multiply();
  return result;
}

console.log(add(3, 4));
