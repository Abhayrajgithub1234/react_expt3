import React, { useState } from 'react';
import './App.css';

 function App() {
    // Initialize the state for counter, step, and minimum value
    const [counter, setCounter] = useState(0);
    const [step, setStep] = useState(1);
    const minValue = 0;

    // Handle increment
    const increment = () => {
        setCounter(counter + step);
    }

    // Handle decrement
    const decrement = () => {
        if (counter - step >= minValue) {
            setCounter(counter - step);
        }
    }

    // Reset counter to initial value
    const resetCounter = () => {
        setCounter(0);
    }

    // Handle step change
    const handleStepChange = (event) => {
        const value = Number(event.target.value);
        if (value > 0) {
            setStep(value);
        }
    }

  
  return (
  <div className="App">
    <h1>Counter Application</h1>

    <div className="counter-container">
      <h2>{counter}</h2>

      <button onClick={increment}>Increase</button>
      <button onClick={decrement}>Decrease</button>
      <button onClick={resetCounter}>Reset</button>

< div className="step-container">   
 <label>  Step: </label>
        <input
          value={step}
          onChange={handleStepChange}
          min="1"
        />
  </div>
  </div>
  </div>
);

}

export default App;
