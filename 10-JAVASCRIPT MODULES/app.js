import {random,people } from './utils/data.js'

import showpeople from './utils/showPeople.js'

import get from './utils/getElement.js'

const container = get('.container')
const btn = get('.btn')
// const container1 = document.querySelector('.container1')
// console.log(container1 );



btn.addEventListener('click',()=>{
  container.innerHTML = showpeople(people)
})
