// string properties and methods
// wrapper string object
let text = " Peter Jordan";
let result = text.length;
console.log(result);

console.log(text.length);
console.log(text.toLowerCase());
console.log(text.toUpperCase());
console.log(text.charAt(0));
console.log(text.charAt(text.length - 1));
console.log(text.indexOf("e"));
console.log(text);
console.log(text.trim());
console.log(text.trim().toLocaleLowerCase().startsWith("peter"));
console.log(text.includes("eter"));
console.log(text.slice(0, 2));
console.log(text.slice(-3));

// Template Literals - ES6+
// backtick characters ' ' - above tab (left from one)
// Interpolation ${} - insert exprression(value)

const name = "john";
const age = 25;
const sentence = "hey it's " + name + " and he is " + age + " years old.";

const value = `Hey it's ${name} and he is ${age} years old. And here is some simple math ${
  4 + 4
}`;
console.log(value);

console.log(sentence);

// Array Properties and Methods
let names = ["john", "bobo", "barry", "olga", "ben"];

// length
console.log(names.length);
console.log(names[names.length - 1]);

// concat
const lastNames = ["pepper", "onion", "banana"];
const allNames = names.concat(lastNames);
console.log(allNames);
// reverse
console.log(allNames.reverse());

// unshift
allNames.unshift("susy");
allNames.unshift("anna");
console.log(allNames);

// shift
allNames.shift();
allNames.shift();
allNames.shift();
allNames.shift();
console.log(allNames);

// push
allNames.push("susy");
console.log(allNames);

// pop
allNames.pop();
// allNames.pop();
// allNames.pop();
// allNames.pop();
console.log(allNames);

// splice = mutates original array
const specificNames = allNames.splice(0, 3);
console.log(specificNames);
console.log(allNames);
