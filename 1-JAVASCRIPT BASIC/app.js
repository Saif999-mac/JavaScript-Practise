document.querySelectorAll(".btn").forEach((item) => {
  item.addEventListener("click", () => {
    alert("this is good");
  });
});
// document.write('hello world);
//alert('hello world);
//console.log('hello world);

document.writeln("hello world");
console.log("hello world");

// variable - most basic building block
// variable - store, access, modify === value
// declare, assignment operator, assign value
// assign value later. modify exisiting

// must start with letter, $ or _
// cannot start with number

let name = "john shrimp taco Vl";
let address, zip, state;
address = "101 main street";
zip = "60612";
state = "CA";
console.log(address, zip, state);
console.log(name);

// string concantenation - combine string value
// '' - backticks (template strings) easier option

const website = "youtube";
const url = "https://" + website + ".com";
console.log(url);

// numbers
// loosely typed = don.t declare type
const number = 34;
let pants = 2.486;
pants = "are great";
pants += 2;
const number2 = 2.456;
const number3 = "2.456";
console.log(pants);

const add = number + number2;
const sub = number - number2;
const mult = number * number2;
const div = number / number2;

console.log(add);
console.log(sub);
console.log(mult);
console.log(div);
console.log(number3);

// modulus
const slices = 10;
const children = 3;
const amount = slices % children;

const random = 4 + 6 + 10 * 10;
const random2 = (4 + 6 + 10) * 10;
console.log(random);
console.log(random2);

console.log(amount);

let number4 = 10;
let number5 = 23;
const result2 = number4 + number5;
console.log(result2);

// data types - 7 total
// object - arrays, functions, objects

// typeof - operator (typeof variable) (typeof value)

// string
const text = "some text";
// number
const number6 = 45;
// boolean
let value1 = true;
let value2 = false;
// null
const result = null;
// undefined
let name3;
// symbol(ES6)
console.log(typeof text);
console.log(typeof "hello world");
console.log(typeof number6);
console.log(typeof value1);
console.log(typeof value2);
console.log(typeof null);
console.log(typeof name3);

// Arrays, Function and Objects
// Arrays - [], 0 index based

const friend1 = "anna";
const friend2 = "anna";
const friend3 = "anna";
const friend4 = "anna";

const friends = ["john", "peter", "bob", "susy", 45, undefined, null];

let bestFriend = friends[2];
friends[4] = "anna";
console.log(friends);
console.log(friends[4]);

console.log(bestFriend);

console.log(friends[0]);

// function
const bob = "Bob";
const suzy = "Suzy";
const Anna = "Anna";
function greet(name, second) {
  // logic
  console.log(second);

  console.log("hello there " + name);
}
// greet bob
greet("Bob");
// greet anna
greet(Anna, "Bob");
// greet suzy
greet("suzy");
// params - when declare/define
// placeholders, local var
// arguments - when invke/call/run
// use vars/values, multiple param, undefined

const wallHeight = 80;

function calculate(value) {
  return value * 2.54;
  return "hello world";
}
const width = calculate(100);
const height = calculate(wallHeight);

const dimensions = [width, height];
console.log(dimensions);

// Objects
const person = {
  name: "john",
  lastName: "peters",
  age: 40,
  education: false,
  married: true,
  siblings: ["anna", "susan", "peter"],
  greeting: function () {
    console.log("hello my name is JOHN");
  },
};
const age = person.age;
console.log(age);
person.name = "bob";
console.log(person.name);
console.log(person.siblings[2]);
person.greeting();

// conditional statement
// >, <, >=, <=, ==, ===, !=, !===

const value4 = 2 > 1;
const value3 = 1 > 2;

if (value3) {
  console.log("hello world");
} else {
  console.log("hello people");
}

const num1 = 6;
const num2 = "6";
const value5 = num1 == num2;
const value6 = num1 === num2;
console.log(value5);
console.log(value6);

const result1 = num1 >= num2;

const value = false;
if (!value) {
  console.log("value is false");
}
if (num1 > num2) {
  console.log("first number is bigger than second");
} else if (result1) {
  console.log("first number is equal to a second");
} else {
  console.log("second number is bigger than first");
}
// logical operators
// (|| - OR), (&& - AND), !
const name1 = "peter";
const age1 = 24;

if (name1 !== "bob" || age1 === 24) {
  console.log("hello there user");
} else {
  console.log("wrong values");
}
// switch
// dice value : 1 - 6
const dice = 2;

// switch
switch (dice) {
  case 1:
    console.log("you got one");
    break;
  case 2:
    console.log("you got two");
    break;
  case 3:
    console.log("you got three");
    break;

  default:
    console.log("you did not roll the dice");
}

// else if
// if (dice === 1) {
//   console.log("you got one");
// } else if (dice === 2) {
//   console.log("you got two");
// } else {
//   console.log("you did not roll the dice");
// }

// if
// if (dice === 1) {
//   console.log("you got one");
// }
// if (dice === 2) {
//   console.log("you got two");
// }
// if (dice < 1 || dice > 6) {
//   console.log("you did not roll the dice");
// }

// loops
// repeatedly run a block of code while condition is true
// TURN OFF AUTOSAVE

let amount1 = 10;

while (amount1 > 0) {
  console.log("i have " + amount1 + " dollars and I'm going to the mall");
  amount1--;
}

// do while loop
let money = 0;
do {
  console.log("you have " + money + " dollars");
  money++;
} while (money <= 10);

// for loops
// let i;
// for (i = 0; i < 10; i++) {
//   console.log("and the number is :  " + i);
// }

for (let number = 11; number >= 0; number--) {
  console.log("and the number is : " + number);
}
