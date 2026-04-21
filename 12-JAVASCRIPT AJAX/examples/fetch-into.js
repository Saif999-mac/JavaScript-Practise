// Fetch built-in
// promised based
// XHR is not wrong, you can complete all our upcoming examples and projects using XHR. Fetch is just alternative approach that has simpler and cleaner syntax. The end result is the same. Still get dynamically, behind the scenes.

const url = "./api/people.json";

// const response = fetch(url);
// console.log(response);

// fetch(url)
//   .then((resp) => {
// reponse object
// usefull properties and methods
// console.log(resp);
// convert response to data json
// return response
//   return resp.json();
// })
// .then((data) => {
//   console.log(data);
// })
// .catch((err) => console.log(err));

fetch(url)
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((err) => console.log(err));
