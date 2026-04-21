// Callback function, high order function, function as first call object/citizens
// function are first call object - stored in variable(expression),passed as argument to another func, return from the function
// callBack function - passed to another func as an argu and executed inside thst function
// high order func - accepts another func as argu or return another func as a result

// function greetMorning(name) {
//   const myName = "john";
//   console.log(`Good morning ${name}, my name is ${myName}`);
// }
// function greetAfternoon(name) {
//   const myName = "john";
//   console.log(`Good afternoon ${name}, my name is ${myName}`);
// }

function morning(name) {
  return `Good morning ${name.toUpperCase()}`;
}
function afternoon(name) {
  return `Good afternoon ${name.repeat(3)}`;
}
function greet(name, cb) {
  const myName = "john";
  console.log(`${cb(name)},my name is ${myName}`);
}

greet("bobo", morning);
greet("peter", afternoon);

// forEach
// does not return new array

// IMP Map
// does return a new array
// does not change size of original array
// uses values from original array when making new one

// filter
// does return new array
// can manipulate the size of new array
// return based on condition

// reduce
// iterates, callback function
// reduces to single value - number, array, object
// 1 parameter ('arr') - total of all calculation
// 2 parameter ('curr) - current iteration/value

const people = [
  { name: "bob", age: 20, position: "developer", id: 1, salary: 200 },
  { name: "peter", age: 25, position: "designer", id: 2, salary: 300 },
  { name: "susy", age: 30, position: "the boss", id: 3, salary: 500 },
  { name: "anna", age: 35, position: "seniorDeveloper", id: 4, salary: 500 },
];

const total = people.reduce(function (acc, currItem) {
  console.log(`total ${acc}`);
  console.log(`current money : ${currItem.salary}`);
  acc += currItem.salary;
  return acc;
}, 500);
console.log(total);

// find
// const names = ["bob", "peter", "susy"];
// console.log(
//   names.find(function (name) {
//     return name === "bob";
//   })
// );
// const person = people.find(function (person) {
//   return person.id === 3;
// });

// console.log(person.name);

// const person2 = people.filter(function (person) {
//   return person.id === 3;
// });
// console.log(person2[0].name);

// filter
// const youngPeople = people.filter(function (person) {
//   return person.age <= 25;
// });
// const developers = people.filter(function (person) {
//   return person.position === "seniorDeveloper";
// });
// console.log(developers);

// Map
// const age = people.map(function (person) {
//   return person.age + 20;
// });
// const newPeople = people.map(function (person) {
//   return {
//     firsName: person.name.toUpperCase(),
//     oldAge: person.age + 20,
//   };
// });

// const names = people.map(function (person) {
//   return `<h1>${person.name}</h1>`;
// });
// console.log(names);

// ForEach
// function showPerson(person) {
//   console.log(person.position.toUpperCase());
// }

// // people.forEach(showPerson);
// people.forEach(function (item) {
//   console.log(item.position.toUpperCase());
// });

// math
// const number = 4.56789;
// const result = Math.floor(number);

// const number = 4.12222;
// const result = Math.ceil(number);

// const number = 25;
// const result = Math.sqrt(number);

// const result = Math.PI;
// const result = Math.min(4,5,6,7,8,9)
// const result = Math.max(4, 5, 6, 7, 8, 9, 100, 200, 1000);

const result = Math.floor(Math.random() * 10 + 1);
console.log(result);

// Date

const months = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

const days = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

const date = new Date("3/27/2007");
const month = date.getMonth();
console.log(months[month]);

const day = date.getDay();
console.log(days[day]);

console.log(date.getDate());
console.log(date.getFullYear());

const sentence = `${days[day]}, ${date.getDate()} ${
  months[month]
} ${date.getFullYear()}`;

document.body.innerHTML = sentence;
