// javascript is single threaded, synchronous language.
// make soup
// boil water for 10 min
// chop carrots
// add corots boil for 5 min
// chop onion
// add onion boil for 5 min
// BROWSER!!!!! Fetch Data, Get Geolocation, setTimeout, setTimer etc
// callbacks, promises, async/await

const heading1 = document.querySelector(".one");
const heading2 = document.querySelector(".two");
const heading3 = document.querySelector(".three");
const container = document.querySelector(".img-container");
const btn = document.querySelector(".btn");

const url = "https://picsum.photos/1920/1080?random";

btn.addEventListener("click", () => {
  loadImage(url).then((data) => container.appendChild(data));
});

function loadImage(url) {
  return new Promise((resolve, reject) => {
    let img = new Image();
    img.addEventListener("load", () => {
      resolve(img);
    });
    img.addEventListener("error", () => {
      reject(new Error(`Failed to load image from the source : ${url}`));
    });
    img.src = url;
  });
}
