
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>My React Counter</h1>

      <h2 style={{ color: count < 0 ? "red" : "white" }}>{count > 0 ? "Positive number" : count < 0 ? "Negative number" : "Zero"}</h2>
      

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>
      <button onClick={() => setCount(0)}>
        Reset
      </button>

    </>
  )
}

export default App
