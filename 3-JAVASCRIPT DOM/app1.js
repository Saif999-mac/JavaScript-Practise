// classNAme
// classList

const first = document.getElementById("first");
const second = document.getElementById("second");
const third = document.getElementById("third");

// const classValue = first.className;
// console.log(classValue);

second.className = "colors text";

// third.classList.add("colors");
third.classList.add("text", "colors");
third.classList.remove("text");

let result = third.classList.contains("colors");
if (result) {
  console.log("hello world");
} else {
  console.log("does not have a class");
}

// createElement('element)
// createTextNode('text content)
// element.appendChild(childElement)

// insertBefore('element','location')

// replaceChild('new','old')
const result1 = document.querySelector("#result");
const first1 = document.querySelector(".red");

// create empty element
const bodyDiv = document.createElement("div");
// create text node
const text = document.createTextNode("a simple body div");
bodyDiv.appendChild(text);

document.body.insertBefore(bodyDiv, result1);
// result element
const heading = document.createElement("h2");
const headingText = document.createTextNode("dynamic heading");
heading.appendChild(headingText);
heading.classList.add("blue");

result1.insertBefore(heading, first1);

const smallHeading = document.createElement("h6");
const smallText = document.createTextNode(`i'm small heading text`);
smallHeading.classList.add("red");
smallHeading.appendChild(smallText);
document.body.replaceChild(smallHeading, bodyDiv);

console.log(result1.children);

// prepend
// innertext
const heading1 = document.createElement("h2");
heading1.innerText = "i am a dynamic heading";
document.body.prepend(heading1);

// remove
// removeChild
const result2 = document.querySelector("#result");
// result2.remove();
const heading2 = result2.querySelector("h1");
result2.removeChild(heading2);
console.log(heading2);
