import { useState } from 'react'

const messages = [
  'Learn React ⚛️',
  'Apply for jobs 💼',
  'Invest your new income 🤑',
]
const name = ['Richard', 'Emmanuel', 'Gloria']

function App() {
  const [step, setStep] = useState(1)


  function changeStateForward() {
    if (step < 3)
      setStep((step) => {
        return step + 1
      })
  }
  function changeStateBackward() {
    if (step > 1)
      setStep((step) => {
        return step - 1
      })
  }
  return (
    <div className="steps">
      <div className="numbers">
        <div className={`${step >= 1 ? 'active' : ' '}`}>1</div>
        <div className={`${step >= 2 ? 'active' : ' '}`}>2</div>
        <div className={`${step >= 3 ? 'active' : ' '}`}>3</div>
      </div>
      <p className="message">
        Steps {step}: {messages[step - 1]} {name [step-1]}
      </p>
      <div className="buttons">
        <button
          onClick={changeStateBackward}
          style={{ backgroundColor: '#7950f2', color: '#fff' }}
        >
          previous
        </button>
        <button
          onClick={changeStateForward}
          style={{ backgroundColor: '#7950f2', color: '#fff' }}
        >
          next
        </button>
      </div>
    </div>
  )
}
export default App
