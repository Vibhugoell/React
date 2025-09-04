import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [count, setCount] = useState(0)
  const addValue=()=>{
    if(count<20)
    setCount(count+1);
   }
   const subValue=()=>{
    if(count>0)setCount(count-1);
   }
  return (
    <>
    <h1>React Learning</h1>
    <h2>Counter : {count}</h2>
    <button onClick={addValue}>Add</button>
    <button onClick={subValue}>Remove</button>
    </>
  )
}

export default App
