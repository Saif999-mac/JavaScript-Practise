/*
prototypal Inheritance Model
Javascript uses prototypal inheritance model, that means that every constr func/class has a prototype property that is shared by every instance of the constructor/ class. so any properties and method or prototype can be cessed by every inst. prototype property returns a object
*/

// ES6 Classes - Syntactic sugar
// Prototypal Inheritance
function Account(name, initialBalance) {
  this.name = name;
  this.balance = initialBalance;
}

const john = new Account("john", 200);
const bob = new Account("bob", 0);

Account.prototype.bank = "CHASE";
Account.prototype.deposit = function (amount) {
  this.balance += amount;
  console.log(`Hello ${this.name},your balance is ${this.balance}`);
};
console.log(john.bank);
console.log(bob);
