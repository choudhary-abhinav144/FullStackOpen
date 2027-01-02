import  personService from '.././services/persons.js'

const Display=({persons,toShow,setPersons})=>{
  const personsToShow=persons.filter(person=>person.name.toLowerCase().includes(toShow.toLowerCase()))
  const deletePerson=(id)=>{
    const person=persons.find(p=>p.id===id)
    if (!window.confirm(`Delete ${person.name} ?`)) return
    personService.remove(id).then(()=>{
      setPersons(persons.filter(p=>p.id!==id))
    }).catch(error => {
      
    })
  }
  return(
    personsToShow.map((person)=><div key={person.id}>{person.name} {person.number} <button onClick={() => deletePerson(person.id)}>delete</button></div>)
  )
}
export default Display