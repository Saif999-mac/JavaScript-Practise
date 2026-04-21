// javascript is single threaded, synchronous language.

// callbacks, promises, async/await

const heading1 = document.querySelector(".one");
const heading2 = document.querySelector(".two");
const heading3 = document.querySelector(".three");
const container = document.querySelector(".img-container");
const btn = document.querySelector(".btn");

const url = "https://picsum.photos/1920/1080?random";

btn.addEventListener("click", () => {
  addColor(1000, heading1, "red")
    .then(() => addColor(2000, heading2, "green"))
    .then(() => addColor(2000, heading3, "blue"))
    .catch((err) => console.log(err));
});

function addColor(time, element, color) {
  return new Promise((resolve, reject) => {
    if (element) {
      setTimeout(() => {
        element.style.color = color;
        resolve();
      }, time);
    } else {
      reject(new Error(`there is no such element ${element}`));
    }
  });
}
