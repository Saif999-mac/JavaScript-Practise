// var, let, const
// define, update, redefine
// const cannot mutate primitive

// define
var number = 100;
console.log(number);
// update
number = 200;
console.log(number);
// redefine
var number = "orange";
console.log(number);

let amount = 100;
console.log(amount);
amount = 200;
console.log(amount);
// let amount = "orange";

const total = 100;
console.log(total);
// total = 200;
const person = { name: "bob" };
person.name = "john";
console.log(person.name);

// var, let, const
// let, const - blocked scoped {} - anything within {}
// var - function scoped

// global scope
console.log(amount1);

var amount1 = 100;

function greet() {
  // local scope
  var random = "somr random value";
  console.log(`hello there ${amount1} ${random}`);
}
// console.log(random);

// greet();

let total1 = 1000;
let test = true;

if (test) {
  let total1 = "oranges and onions";
  let value = "some random value";
  console.log("hello there");
}
{
  let total = 100;
  console.log(total);
}
{
  let total = 100;
  console.log(total);
}

console.log(total1);

// template/string/literals
// ` backticks

const name = "bobby";
const lastname = "sanders";
const age = 25;
const hobbies = ["surfing", "banking", "bowling"];

const phrase =
  "My full name is " + name + " " + lastname + "ans I'm " + age + "year old.";

const phrase1 = `My full name is ${name} ${lastname.toUpperCase()} and I'm ${
  age * 2
} years old`;
console.log(phrase1);
const result = document.getElementById("result");
result.innerHTML = ` <ul>${hobbies
  .map((item) => {
    return `<li>${item}</li>`;
  })
  .join("")}</ul>`;

// backticks Template string
// tagged template literals

const author = "Some Author";
const statement = "Some Statement";

const quote = highlight`Here is the ${statement} by ${author} and it could not be more ture`;
console.log(quote);

const results = document.getElementById("results");
results.innerHTML = quote;

function highlight(text, ...vars) {
  const awesomeText = text.map((item, index) => {
    return `${item} <strong class = "blue">${vars[index] || ""}</strong>`;
  });
  return awesomeText.join("");
}

// Arrow Function or Fat Arrow Function
// no name, always ecpression, assign to variable
// no func keyword
// 'this'

// function sayHI() {
//   console.log("hello");
// }
// sayHI();

// const hello = function (name) {
//   console.log(`hello ${name}`);
// };
// hello("bob");

// function triple(value1, value2) {
//   return value1 * value2 * 3;
// }

const sayHi = () => console.log("hello");
sayHi();

const double = (value) => value * 2;
const num = double(4);
console.log(num);

// two parameter and more than one line
const multiple = (num1, num2) => {
  const result1 = num1 * num2;
  // more code here
  return result1;
};
const sum = multiple(4, 6);
console.log(sum);

// returnobject
const object = () => ({ name: "john", age: 25 });
const person1 = object();
console.log(person1);

// arrow func as callback func
const numbers = [1, 2, 3, 4, 5, 6];
const big = numbers.filter((number, index) => {
  console.log(index);
  return number > 2;
});
console.log(big);

const btn = document.querySelector(".btn");
// btn.addEventListener("click", () => console.log("you clicked me"));

// Arrow funct or Fat Arrow func
// reg func : 'this' refer parent, left of the dot
// arrow funct : refers to its current surrounding scope

const bob = {
  firstname: "bob",
  lastname: "smith",
  sayName: function () {
    console.log(this);
    setTimeout(() => {
      console.log(this);
      console.log(`hello, my name is ${this.firstname} ${this.lastname}`);
    }, 2000);
  },
};
const anna = {
  firstname: "anna",
  lastname: "sanders",
  sayName: () => {
    console.log(this);
    console.log(`hello, my name is ${this.firstname} ${this.lastname}`);
  },
};
bob.sayName();
// anna.sayName();

btn.addEventListener("click", function () {
  console.log(this);
  setTimeout(() => {
    this.style.color = "black";
  }, 2000);
});

// default parameter, arrow funct gotchas

sayHii();
const john = "john";
const peter = "peter";

function sayHii(person = "susan") {
  console.log(`hi ${person}`);
}
const sayHello = (person = "bob") => console.log(`hello ${person}`);
sayHello();

// destructuring swap variable
// faster/easier way to access/unpack values from arrays
// objects into variables
// arrays

const fruits = ["orange", "banana", "lemon"];
const friends = ["x", "y", "z", "s", "k"];

const orange = fruits[0];
const banana = fruits[1];
const lemon = fruits[2];
console.log(orange, banana, lemon);

const [x, , z, , k] = friends;
console.log(x, z, k);

let first = "bob";
let second = "john";
[second, first] = [first, second];

console.log(first, second);

const bo = {
  first1: "bo",
  last: "sander",
  city: "chicago",
  siblings: {
    sister: "jane",
  },
};

function printPerson([first, last, city]) {
  console.log(first, last, city);
}

const {
  first1: firstName,
  last,
  city,
  zip,
  siblings: { sister: favouriteSibling },
} = bo;
console.log(first, last, city, zip, favouriteSibling);

// new string method
// startwith(), endwith(), include(),repeat()

const person2 = "Peter Smith";
const employee = "23456-EMP-PETER-SMITH";
const manager = "23456-MAN-JOHN-DOE";

// startwith
// console.log(person.startWith("pet"));
// console.log(employee.startsWith("EMP", 6));

// endswith
// console.log(manager.endsWith("DOE"));
// console.log(manager.endsWith("MAN", 9));

// includes
// console.log(employee.includes("PETER"));

const multiplyPeople = (person, amount = 5) => person2.repeat(amount);

// repeat
const people = multiplyPeople(person, 10);
console.log(people);

// for of - loops through the values of an iterable object
// string, array, map, set etc - NOT OBJECT
// unlike forEach - we can use break, continue

const fruit = ["apple", "orange", "banana", "peach"];
const longName = "john Smith Pepper III";
let shortName = "";

for (const letter of longName) {
  // console.log(letter);
  if (letter === " ") {
    continue;
  } else {
    shortName += letter;
  }
}
// console.log(shortName)

for (const fruits of fruit) {
  if (fruits === "banana") {
    // break;
    continue;
  }
  console.log(fruits);
}

// spread Operator...
// allows an interable to spread/expand individualy inside reciever
// split into single item and copy
// ES2018 = ES8

const p1 = { name: "john", job: "developer" };
const p2 = { ...p1, city: "chicago", name: "peter" };
console.log(p1);
console.log(p2);

const udemy = "udemy";
const letters = [...udemy];
// console.log(letters);

const boys = ["john", "peter", "bob"];
const girls = ["susan", "anna"];
const bestFriend = "arnold";

const friendss = [...boys, ...girls, bestFriend];
console.log(friendss);

// const newFriends = friendss;
const newFriends = [...friendss];
newFriends[0] = "karina";
console.log(newFriends);
console.log(friendss);

// Spread Operators
const headings = document.querySelectorAll("h1");
const resultss = document.getElementById("resultss");

const text = [...headings]
  .map((item) => `<span> ${item.textContent}</span>`)
  .join("");
console.log(text);
resultss.innerHTML = text;

// Spread Operators

const number1 = [23, 45, 88, 2345];
console.log(Math.max(...number1));

const john1 = ["john", "sanders"];
const sayHellos = (name, lastName) => {
  console.log(`hello ${name} ${lastName}`);
};
sayHellos(...john1);
