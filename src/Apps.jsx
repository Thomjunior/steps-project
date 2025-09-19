import { useState } from 'react'

const messages = [
  'Learn React ⚛️',
  'Apply for jobs 💼',
  'Invest your new income 🤑',
]

function Apps() {
  const [step, setStep] = useState(1)

  function handForward() {
    if (step < 3)
      setStep((prevNote) => {
        return prevNote + 1
      })
  }
  function handBack() {
    if (step > 1)
      setStep((prevNote) => {
        return prevNote - 1
      })
  }
  return (
    <div className="container">
      <div className="steps">
        <div className={`${step >= 1 ? 'active' : ' '}`}>1</div>
        <div className={`${step >= 2 ? 'active' : ' '}`}>2</div>
        <div className={`${step >= 3 ? 'active' : ' '}`}>3</div>
      </div>
      <div className="message">
        <h2>{messages[step - 1]}</h2>
      </div>
      <div className="btn">
        <button onClick={handBack}>previous</button>
        <button onClick={handForward}>Next</button>
      </div>
    </div>
  )
}
export default Apps
