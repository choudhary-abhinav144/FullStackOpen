import { useState } from 'react'
const StatisticLine=({text,value})=>{
  return(
    <tr>
    <td>{text}</td>
    <td>{value}</td>
    </tr>
  )
}
const Statistics = ({good,neutral,bad}) => {
  const all=good+neutral+bad
  const average=(good-bad)/(all)
  const positive=(good*100/(all))+' %'
  if(all!==0){
    return (
      <table>
        <tbody>
        <StatisticLine text="Good" value={good}/>
        <StatisticLine text="Neutral" value={neutral}/>
        <StatisticLine text="Bad" value={bad}/>
        <StatisticLine text="Average" value={average}/>
        <StatisticLine text="Positive" value={positive}/>
        </tbody>
      </table>
    )}
  else{
    return(
      <>No feedback given</>
    )
  }
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>Give Feedback</h1>
      <button onClick={() => setGood(good + 1)}>Good</button>
      <button onClick={() => setNeutral(neutral + 1)}>Neutral</button>
      <button onClick={() => setBad(bad + 1)}>Bad</button>
      <h1>Statistics</h1>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}
export default App