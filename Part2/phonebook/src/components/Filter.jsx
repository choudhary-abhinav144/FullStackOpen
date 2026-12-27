const Filter=({toShow,setToShow})=>{
  const inputToShow=(event)=>{
    setToShow(event.target.value)
  }
  return(
    <form >
      <div>
        filter shown with <input onChange={inputToShow} value={toShow}/>
      </div>
    </form>
  )
}
export default Filter