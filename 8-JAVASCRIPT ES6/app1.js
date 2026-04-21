// rest operators ...
// gather/collect the items

// arrays
const fruit = ["apple", "orange", "lemon"];
const [first, second, ...fruits] = fruit;
console.log(first, fruits);

// object
const person = { name: "john", lastName: "smith", job: "developer" };
const { job, ...rest } = person;
console.log(job, rest);

const testScore = [78, 90, 56, 43, 99, 65];

const getAverage = (name, ...scores) => {
  console.log(name);
  console.log(scores);
  let total = 0;
  for (const score of scores) {
    total += score;
  }
  console.log(`${name}'s average score is ${total / scores.length}`);
};

getAverage(person.name, 78, 90, 56, 43);
getAverage(person.name, ...testScore);

// Array.from and Array.of - NOT ON THE PROTOTYPE
// of creates a new array instance from a variable number of arguments.

const example = ["one", "two", "three"];
// console.log(example);
// console.log(example.map);
// console.log(example.from);
// console.log(example.of);

const friends = Array.of("john", 2, true);
console.log(friends);

// from = retruns array object from any object with a length property or an iterable object
// from turns array-like/ish iinto array - string,mldeList, set

const udemy = "udemy";
console.log(Array.from(udemy));

function countTotal() {
  //   console.log(arguments);
  let total = Array.from(arguments).reduce(
    (total, currNum) => (total += currNum),
    0
  );
  console.log(total);
}
countTotal(67, 89, 54, 100);

const p = document.querySelectorAll("p");
const result = document.getElementById("result");
const seconds = document.getElementById("seconds");

let newText = Array.from(p);
newText = newText.map((item) => `<span>${item.textContent}</span>`).join(" ");
result.innerHTML = newText;

const text = Array.from(document.querySelectorAll("p"), (item) => {
  return `<span>${item.textContent}</span>`;
}).join(" ");

second.innerHTML = text;

// find - gets specific item
// findIndex - get's index of the item
// every - every item in the arry
// some - at least one item

const people = [
  { id: 1, name: "john" },
  { id: 2, name: "peter" },
  { id: 3, name: "anna" },
];
const grades = ["A", "B", "A", "B", "C"];
const goodGrades = ["A", "B", "A", "B"];

// const anna = people.filter((person) => person.name === "anna");
// console.log(anna);
// console.log(anna[0].name);
// console.log(anna[0].id);

// find
const anna = people.find((person) => person.name === "anna");
console.log(anna);

const person1 = people.findIndex((item) => item.id === 3);
console.log(person1);
const newPeople = people.slice(0, person);
console.log(newPeople);

const allGoodGrades = goodGrades.every((grade) => grade !== "C");
console.log(allGoodGrades);
const oneBadGrade = grades.some((grade) => grade === "C");

// 'for in' loop - iterate over object propeerties
// not advised to use it on array especially if the order is imp
// on array use "for of" loop instead

// three method to convert object into array
// onject.keys() - converts property names into array
// onject.values() - converts property value into array
// object.entries() - converts both

const persons = {
  name: "john",
  age: 25,
  status: "student",
};

for (const propertyName in persons) {
  console.log(`${propertyName} : ${persons[propertyName]}`);
}

const keys = Object.keys(persons);
console.log(keys);

const values = Object.values(persons);
console.log(values);

const results = Object.entries(persons);
console.log(results);

// map method

const newResult = results.map((item) => {
  const [first, second] = item;
  console.log(first, second);
  return first;
});
console.log(newResult);

// for of
for (const [first, second] of results) {
  // const [first, second] = item;
  console.log(first, second);
}

// set object - stores a collection of unique values of any type

// new Set()
// add(value)
// delete(value)
// clear()
// has(value)

// iterators
// entries(),keys(),values(),forEach()

const unique = new Set();

const random = "third";

unique.add("first");
unique.add("second");
unique.add(random);
unique.add("first");
unique.add(4);

// const resul = unique.delete("third");
// console.log(resul);

const resul = unique.delete("five");
console.log(resul);

const isValue = unique.has(4);
console.log(isValue);

console.log(unique);

// new Set() - accepts iterable object

const products = [
  {
    title: "high-back bench",
    company: "ikea",
  },
  {
    title: "albany table",
    company: "marcos",
  },
  {
    title: "accent chair",
    company: "caressa",
  },
  {
    title: "wooden table",
    company: "ikea",
  },
];

// const companies = products.map((item) => item.company);
// console.log(companies);

// const uniqueCompanies = new Set(companies);
// console.log(uniqueCompanies);

// const finalCompanies = ["all", ...uniqueCompanies];
// console.log(finalCompanies);

// all together up one
const resultx = ["all", ...new Set(products.map((item) => item.company))];
console.log(resultx);

// string includes() - checks if a string contains another string.

const productss = [
  { title: "Modern Poster" },
  { title: "Bar Stool" },
  { title: "Armchair" },
  { title: "Leather Chair" },
];

const texts = "a";

const filteredProducts = productss.filter((product) =>
  product.title.toLowerCase().includes(texts)
);

console.log(filteredProducts);

const firstName = "john";

// const res = firstName.includes("j", 0);

const product = {
  title: "Leather Chair",
};
const res = product.title.includes("le");

console.log(res);

// Array includes() - checks if the item is an array
// usefull in the conditional statements

const groceries = ["milk", "bread", "meat"];

let randomItem = "lemon";
randomItem = "milk";

// const isIncluded = groceries.includes(randomItem, 0);
// console.log(isIncluded);

if (groceries.includes(randomItem)) {
  console.log(`yeah it's on the list`);
}
