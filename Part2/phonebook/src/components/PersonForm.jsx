import axios from "axios"
import { useState } from "react"
import  personService from '.././services/persons.js'
import Notification from './notification.jsx'
import Error from './Error.jsx'
const PersonForm=({persons,setPersons})=>{
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber]=useState('')
  const [notificationMessage, setNotificationMessage] = useState(null)
  const [error,setError]=useState(null)
  const handleSubmit=(event)=>{
    event.preventDefault()
    for(let i=0;i<persons.length;i++){
      if(persons[i].name===newName){
        const person=persons.find(p=>p.name===newName)

        if(window.confirm(`${newName} is already added to phonebook, replace the old number with the new one ?`)){
          personService.update(person.id,{name:newName,number:newNumber})
          .then(response=>{
            setPersons(persons.map(p=>p.id===person.id?response:p))
            setNewName('')
            setNewNumber('')
            setNotificationMessage(`Updated ${response.name}`)
            setTimeout(()=>{
              setNotificationMessage(null)
            },5000)
          }).catch(error=>{
            setError(`Information of ${newName} has already been removed from server`)
            setPersons(persons.filter(p => p.id !== person.id))
            setTimeout(()=>{
              setError(null)
            },5000)
          })
          return
        }
        else {
          setNewName('')
          setNewNumber('')
          
          return
        }
      }
    }
    personService.create({name:newName,number:newNumber})
    .then(response=>{
      setPersons(persons.concat(response))
      setNewName('')
      setNewNumber('')
      setNotificationMessage(`Added ${response.name}`)
      setTimeout(()=>{
        setNotificationMessage(null)
      },5000)
    })
    
  }
  const inputNewName=(event)=>{
    setNewName(event.target.value)
  }
  const inputNewNumber=(event)=>{
    setNewNumber(event.target.value)
  }
  return(
    <>
    <Error error={error} />
    <Notification message={notificationMessage} />
    <form onSubmit={handleSubmit}>
      <div>
        name: <input onChange={inputNewName} value={newName}/>
      </div>
      <div>number: <input onChange={inputNewNumber} value={newNumber}/></div>
      <div>
        <button  type="submit">add</button>
      </div>
    </form>
    </>
  )
}
export default PersonForm