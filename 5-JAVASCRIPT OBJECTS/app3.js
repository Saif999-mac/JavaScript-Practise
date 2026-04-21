// call - runs instantly, argument - list of items
// apply - runs instantly, arguments - array of items
// bind - assign, use later, arguments - list of items

const john = {
  name: "john",
  age: 24,
};

const susan = {
  name: "susan",
  age: 21,
};
// john.greet();

function greet(city, country) {
  console.log(this);
  console.log(
    `Hello I'm ${this.name} and I'm ${this.age} year old and i live in ${city}, ${country}`
  );
}

// call

// greet.call(john, "san diego", "us");
// greet.call(susan, "san diego", "us");
// greet.call({ name: "peter", age: 30 }, "san diego", "us");

// apply

greet.apply(john, ["san diego", "us"]);
greet.apply(susan, ["san diego", "us"]);
greet.apply({ name: "peter", age: 30 }, ["san diego", "us"]);

// assign, call is later
const susanGreet = greet.bind(susan, "toronto", "ca");
susanGreet();

const counter = {
  count: 0,
  increment() {
    console.log(this);
    this.count++;
    console.log(this.count);
  },
};

const btn = document.querySelector(".increment");

const increment = counter.increment.bind(counter);
btn.addEventListener("click", increment);
btn.removeEventListener("click", increment);
