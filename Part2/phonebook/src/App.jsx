import { useState,useEffect } from 'react'
import Filter from './components/Filter.jsx'
import Display from './components/Display.jsx'
import PersonForm from './components/PersonForm.jsx'
import  personService from './services/persons.js'



const App = () => {
  const [persons, setPersons] = useState([])
  const [toShow,setToShow]=useState('')
  
  const hook=()=>{
    personService.getAll().then(response => {
      setPersons(response)
    })
  }
  useEffect(hook,[])
  
  return (
    <div>
      <h2>Phonebook</h2>
      <Filter toShow={toShow} setToShow={setToShow}  />
      <h2>add a new</h2>
      <PersonForm persons={persons} setPersons={setPersons}/>
      <h2>Numbers</h2>
      <Display  persons={persons} toShow={toShow} setPersons={setPersons}/>
    </div>
  )
}

export default App