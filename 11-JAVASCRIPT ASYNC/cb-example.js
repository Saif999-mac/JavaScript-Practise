// javascript is single threaded, synchronous language.
// make soup
// boil water for 10 min
// chop carrots
// add corots boil for 5 min
// chop onion
// add onion boil for 5 min
// BROWSER!!!!! Fetch Data, Get Geolocation, setTimeout, setTimer etc
// callbacks, promises, async/await

boilWater(0)
console.log("chop carrot");

function boilWater(){
  console.log('boiling...');
  setTimeout(() => {
    console.log('done.');
    console.log('add caroot');
    setTimeout(() => {
      console.log('carrot done');
      console.log('add onions');
      setTimeout(() => {
        console.log('onion done');
      }, 500);
    }, 500);
  }, 10000);
  }

  const heading1 = document.querySelector('.one')
  const heading2 = document.querySelector('.two')
  const heading3 = document.querySelector('.three')

  const btn = document.querySelector('.btn')

  btn.addEventListener('click',() => {
    setTimeout(() => {
      heading1.style.color = 'red'
      setTimeout(() => {
        heading2.style.color = 'green'
        setTimeout(() => {
          heading3.style.color = 'blue'
        }, 1000);
      }, 2000);
    }, 1000);
  })

// PROMISES - Pending, Resolved, Rejected
// then catch - pass another callback