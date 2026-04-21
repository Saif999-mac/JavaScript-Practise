// Objects

// nested object
// set variable as property value
// not notation vs bracket notation

const age = 60;
let random = "random-value";
random = "age";
const person = {
  name: "john",
  age: age,
  married: true,
  sibling: ["anna", "peter"],
  greet: function (name) {
    console.log(`hello, my name is ${name}`);
  },
  sayHello(name) {
    console.log(`hello,my name is ${name}`);
  },
  job: {
    title: "developer",
    company: {
      name: "codding addict",
      address: "123 main street",
    },
  },
  "random-value": "random",
};

console.log(person.job.title);
console.log(person.job.company);
console.log(person);
console.log(person["name"]);
console.log(person["random-value"]);

console.log(person[random]);

// this
// points to the left of the dot

const john = {
  firstName: "john",
  lastName: "andreson",
  fullName: function () {
    console.log(`My Full name is ${this.firstName} ${this.lastName}`);
  },
};
const bob = {
  firstName: "bob",
  lastName: "sanders",
  fullName: function () {
    console.log(`My Full name is ${this.firstName} ${this.lastName}`);
  },
};

john.fullName();
bob.fullName();

// in reg functions(nota rrow) "this"
// determined bt 'HOW'!!! a func is invoked (left of .)

// default to global - window
// arrow func - pump the breaks

function showThis() {
  console.log(this);
}

const anna = {
  name: "anna",
  showThis: showThis,
};
const susy = {
  name: "susy",
  showThis: showThis,
};

anna.showThis();
susy.showThis();

showThis();
const btn1 = document.querySelector(".btn-1");
const btn2 = document.querySelector(".btn-2");

btn1.addEventListener("click", showThis);
btn2.addEventListener("click", showThis);
btn2.addEventListener("click", function () {
  showThis();
});
