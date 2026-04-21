// current target - always refer to element to which the event handler has been attached to
// target - idemtifies the element on which the event occured

// const btns = document.querySelectorAll(".btn");
// btns.forEach(function (btn) {
//   btn.addEventListener("click", function (e) {
//     // console.log(e.currentTarget);
//     // e.currentTarget.style.color = "green";
//     console.log("target", e.target);
//     console.log("currentTarget", e.currentTarget);
//     e.target.style.color = "green";
//   });
// });

// allows select dynamic element
// event propagation - order the events are fired
// event bubbling - clicked element first then bubble up -- default
// event capturing - firs at the root and fires until reaches target

// const container = document.querySelector(".container");
// const list = document.querySelector(".list-items");

// function showBubbling(e) {
//   console.log("current target", e.currentTarget);
//   console.log("target", e.target);
//   if (e.target.classList.contains("link")) {
//     console.log("you clicked on the link");
//   }
// }
// function stopPropagation(e) {
//   console.log("you clicked on list");
//   e.stopPropagation;
// }
// container.addEventListener("click", showBubbling, { capture: true });
// document.addEventListener("click", showBubbling, { capture: true });
// window.addEventListener("click", showBubbling, { capture: true });
// list.addEventListener("click", showBubbling, { capture: true });

// allows select dynamic element
// event propogatiom - order the event are fired
// event bubbling - clicked element first then bubble up -defaults

const container = document.querySelector(".container");
const btn = document.querySelector(".btn");
// const heading = document.querySelector(".heading");

function sayHello() {
  console.log("hello there");
}
btn.addEventListener("click", function () {
  const element = document.createElement("h1");
  element.classList.add("heading");
  element.textContent = `i'm inside the container`;
  container.appendChild(element);
});
container.addEventListener("click", function (e) {
  if (event.target.classList.contains("heading")) {
    console.log("hello there");
  }
});
