import React from 'react'
import { useState } from 'react'
import './App.css'
import Body from './componets/Body'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="App">
        <Body />  
      </div>
    </>
  )
}

export default App
