// global name space/ hard to mantain 
const showpeople = (people) => {
  const newPeople = people.map((person)=>{
    const{name,job} = person;
    return `<p>${name} <strong>${job}</strong></p>`
    
  }).join('')
    return newPeople
}

export default showpeople