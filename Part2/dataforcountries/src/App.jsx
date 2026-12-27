import {useEffect, useState} from 'react'
import axios from 'axios'

const Display=(({country,toShow,setToShow})=>{
  const [weather, setWeather] = useState(null)
  const api_key = import.meta.env.VITE_SOME_KEY
  const countriesToShow=country.filter((country)=>country.name.common.toLowerCase().includes(toShow.toLowerCase()))

  useEffect(() => {
    if (countriesToShow.length === 1 && countriesToShow[0].capital) {
      const capital = countriesToShow[0].capital[0]
      const baseUrl = 'https://' + 'api.openweathermap.org/data/2.5/weather'
      axios
        .get(`${baseUrl}?q=${capital}&appid=${api_key}&units=metric`)
        .then((response) => {
          setWeather(response.data)
        })
    } else {
      setWeather(null)
    }
  }, [toShow, country, api_key])

  if(countriesToShow.length>10){
    return(
    <div>Too many matches, specify another filter</div>
  )}
  else if(countriesToShow.length===0){
    return(
    <div>No matches found</div>)
  }
  else if(countriesToShow.length===1){
    return(
      <div>
        <h1>{countriesToShow[0].name.common}</h1>
        <p>Capital {countriesToShow[0].capital}</p>
        <p>Area {countriesToShow[0].area}</p>
        <h2>Languages</h2>
        <ul>
          {Object.values(countriesToShow[0].languages).map((lang) => (
            <li key={lang}>{lang}</li>
          ))}
        </ul>
        <img src={countriesToShow[0].flags.png} alt="flag-image" />
        {weather !== null ? (
          <div>
            <h2>Weather in {countriesToShow[0].capital[0]}</h2>
            <p>Temperature {weather.main.temp} Celsius</p>
            <img
              src={'https://' + `openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
            />
            <p>Wind {weather.wind.speed} m/s</p>
          </div>
          ) : null}
      
      </div>
    )
  }
  const handleShowButton=(country)=>{
    setToShow(country.name.common)
  }
  return (
    countriesToShow.map((country)=>{
        return(
          <div key={country.name.common}>{country.name.common} <button onClick={()=>handleShowButton(country)}>show</button></div>
        )
      
      }))
    })
const App=()=>{
  const [country, setCountry] = useState([])
  const [toShow, setToShow] =useState('')
  useEffect(()=>{
    axios.get('https://' + 'studies.cs.helsinki.fi/restcountries/api/all').then((response)=>{
      setCountry(response.data)
    })
  },[])
  const handleInput=((event)=>{
    setToShow(event.target.value)
  })
  
  return(
    <div>
      find countries <input type="text" onChange={handleInput} value={toShow}/>
      <Display country={country} toShow={toShow} setToShow={setToShow}/>
    </div>
  )
}
export default App
