// similar to CSS

// select the element or group that you want to affect
// decide the effect

const h1 = document.getElementById("title");
h1.style.color = "red";

const btn = document.getElementById("btn");
btn.style.background = "blue";
btn.style.color = "white";

// assign to variable
const element = document.getElementById("element");
document.querySelector("element");

// window object
// console.log(window);

// return a node object or a node list, which is an array like object
const name = btn.nodeName;
const css = btn.style;
console.log(btn);
console.log(name);

const headings = document.getElementsByTagName("h2");
// headings[0].style.color = "green";

const items = document.getElementsByTagName("li");
items[2].style.color = "orange";
const betterItems = [...items];

betterItems.forEach(function (item) {
  console.log(item);
});

const listItems = document.getElementsByClassName("special");
listItems[3].style.color = "blue";
console.log(listItems);

// quereySelector('any css'); = select single
// quereySelectorAll('any css') = select all

const result = document.querySelector("#result");
result.style.background = "blue";

const item = document.querySelector(".special");
console.log(item);

const lastItem = document.querySelector("li:last-child");
console.log(lastItem);

const list = document.querySelectorAll(".special");

list.forEach(function (item) {
  console.log(item);
  item.style.color = "yellow";
});

// DOM childrens
// const result = document.querySelector("#result");
const allChildren = result.childNodes;

const children = result.children;
console.log(children);

console.log(result.firstChild);
console.log(result.lastChild);

// parent Element
// parent element
const heading1 = document.querySelector("h2");
const parent = heading1.parentElement;
parent.style.color = "red";

// previousSibling
// nextSibling
// return whitespace

const first = document.querySelector(".first");
first.nextElementSibling.style.color = "red";

const last = document.querySelector(".last");
const third = last.previousSibling.previousSibling;
console.log(third);
console.log(last.nextSibling.nextSibling);

// getAttribute();
// setAttribute();

const firstl = document.querySelector(".firstl");
const idValue = firstl.getAttribute("id");
// console.log(idValue);

const link = document.getElementById("link");
const showLink = link.getAttribute("href");
console.log(showLink);

const last1 = link.nextElementSibling;
last.setAttribute("class", "first");
last.textContent = "i also have a class of first";

const links = document.querySelectorAll(".firstl");
console.log(links);
