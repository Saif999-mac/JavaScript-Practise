// blue print
// constructor functions
// new - creates new object, points to it , omit return

// ALL Objectsin JS have acces to constructor
// property that returns a const func that create it.
// build in const func
// arrays and func are objects in js

function Person(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.fullName = function () {
    console.log(
      `My full name is ${this.firstName} ${this.lastName} and i love react`
    );
  };
  console.log(this);
}
// const john = new Person("john", "anderson");
// john.fullName();
// const bob = new Person("bob", "jordan");
// bob.fullName();

const john = new Person("john", "sanders");
console.log(john.constructor);

const bob = {};
console.log(bob.constructor);
const list = [];
console.log(list.constructor);
const sayHi = function () {};
console.log(sayHi.constructor);

const susy = new john.constructor("susy", "carpenter");
susy.fullName();

// blue print
// factory func ad const func
// factory func

function createPerson(firstName, lastName) {
  return {
    firstName: firstName,
    lastName: lastName,
    fullName: function () {
      console.log(
        `My full name is ${this.firstName} ${this.lastName} and i love JS`
      );
    },
  };
}

// const john = createPerson("john", "anderson");
// john.fullName();
// const bob = createPerson("bob", "apple");
// bob.fullName();
// const susy = createPerson("susy", "jordan");
// susy.fullName();
