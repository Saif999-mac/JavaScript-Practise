// closure
// closure gives you an access to an outer funnc scope from an inner func
// make private variable with closures

function outer() {
  let privateVar = "secret";
  function inner() {
    console.log(`hello there secret is : ${privateVar} `);
  }
  return inner;
  inner();
}
// console.log(privateVar);

outer()();

const value = outer();
console.log(value);
value();

// closure Example
function newAccount(name, initialBalance) {
  let balance = initialBalance;
  function showBalance() {
    console.log(`hey ${name}, your balance is ${balance}`);
  }
  function deposit(amount) {
    balance += amount;
    showBalance();
  }
  function withdraw(amount) {
    if (amount > balance) {
      console.log(`hey ${name}, sorry not enough fund`);
      return;
    }
    balance -= amount;
    showBalance();
  }
  return { showBalance: showBalance, deposit: deposit, withdraw: withdraw };
}

const john = newAccount("john", 300);
const bob = newAccount("bob", 1000);

john.showBalance();
john.deposit(400);
john.deposit(1000);
john.withdraw(400);
john.withdraw(2001);
bob.showBalance();
bob.deposit(400);
