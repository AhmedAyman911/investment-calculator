import UserInput from "./components/userInput"
import { useState } from "react"
import Results from "./components/Results"

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 1000,
    annualInvestment: 50,
    expectedReturn: 5,
    duration: 10,
  })

  const isValid = userInput.duration >= 1;

  function HandleInput(ident, newVal) {
    setUserInput(prevUserInput => {
      return {
        ...prevUserInput, [ident]: +newVal
      }
    });
  }


  return (
    <>
      <UserInput HandleInput={HandleInput} userInput={userInput} />
      {isValid ? <Results input={userInput} /> : <p id="header"> Please enter valid Duration</p>}
    </>
  )
}

export default App
