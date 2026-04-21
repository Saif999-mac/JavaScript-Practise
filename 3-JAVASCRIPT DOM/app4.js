// sub,it event listener
// prevent dafault
// how to get a value

const form = document.getElementById("form");
const name = document.getElementById("name");
const password = document.getElementById("password");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  console.log("form submitted");
  console.log(name.value);
  console.log(password.value);
});

// web storage API - provided by browser
// session storage, local storage
// setItem, getItem, removeItem, clear

localStorage.setItem("name", "john");
localStorage.setItem("friend", "peter");
localStorage.setItem("job", "developer");
localStorage.setItem("address", "street 123");

const name1 = localStorage.getItem("name");
console.log(name1);
localStorage.removeItem("name");
const anotherName = localStorage.getItem("name");
console.log(anotherName);
localStorage.clear();

// JSON.stringift(),JSON.parse()
const friends = ["john", "peter", "bob"];

localStorage.setItem("friends", JSON.stringify(friends));

const values = JSON.parse(localStorage.getItem("friends"));
console.log(values[2]);

let fruits;
if (localStorage.getItem("fruits")) {
  fruits = JSON.parse(localStorage.getItem("fruits"));
} else {
  fruits = [];
}

console.log(fruits);
fruits.push("apple");
fruits.push("orange");
localStorage.setItem("fruits", JSON.stringify(fruits));

/*

setInterval - runs function repeatedly,at specific interval
setTimeout - runs function once after specific time

- pass function refereance
- duration in ms(1000ms = 1sec
- default 0, will cover more extensively in async/awaits section 
- returns unique identifier
- clearTimeout to cancel
- on window object
*/
function sayHello() {
  console.log("hello john");
}

// setTimeout(sayHello, 1000);

// will not work
// setTimeout(sayHello(), 1000);

// alternative approach, ES6 arrow function

// setTimeout(function () {
//   console.log("hello john");
// }, 2000);

// pass argument

function showScore(name, score) {
  console.log(`hello ${name},your score is ${score}`);
}
// setTimeout(showScore, 1000, "john", 34);

const firstID = setTimeout(showScore, 1000, "john", 34);
const secondID = setTimeout(showScore, 1000, "peter", 34);

console.log(firstID);
console.log(secondID);

clearTimeout(firstID);

setTimeout;

/*
the DOMContentLoaded event fires when the initial HTML document
hase beed completely and parsed without waiting for stylesheet, images, and subframes to finish loading
window.addEventListener('DOBMContentLoaded',function(){
})
 */
window.addEventListener("DOMContentLoaded", function () {
  const heading = document.querySelector("h1");
  console.log(heading);
  heading.style.color = "red";
});

/*
the load event is fired when the whole page has loaded including all dependent resources
such as stylesheet and images, this is in contrast to DOBContentLoaded, which is fired as soon as thr page DOM has been loaded, without waiting for resources to finish loading.

window.addEventListener('Load',function(){
})
 */
window.addEventListener("load", function () {
  console.log(" I will Run Second");

  const img = document.querySelector("img");
  console.log(img);
  // console.log(img.width);
});
window.addEventListener("DOMContentLoaded", function () {
  console.log("DOMContentLoaded I will Run First");

  const img = document.querySelector("img");
  console.log(img);
  // console.log(img.width);
});

// scroll Event - on element or document

window.addEventListener("scroll", function () {
  console.log(window.scrollY + "px");
  console.log(window.scrollX + "px");
});

/* */
console.log("height : " + window.innerHeight);
console.log("width : " + window.innerWidth);

const btn = document.querySelector(".btn");
const box = document.querySelector(".box");

btn.addEventListener("click", function () {
  const values = box.getBoundingClientRect();
  console.log(values);
});

// the resize event fires when the document view (window) has been resized
window.addEventListener("resize", function () {
  console.log(window.innerWidth);
});
