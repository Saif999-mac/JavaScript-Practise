// hoisting
// func and var declaration are hoisting
// safer to access only after initialized

display();
console.log(display);
// console.log(firstName);
console.log(random);
morecomplex();

const firstName = "john";
let lastName = "jordan";
var random = "random";

function display() {
  console.log("hello world");
}

function morecomplex() {
  console.log(`${firstName},${lastName},${random}`);
}
