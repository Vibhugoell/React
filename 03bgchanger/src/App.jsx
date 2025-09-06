import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color,setColor]=useState("olive");

  return (
    <>
      <div className="w-full h-screen fixed top-0 left-0 duration-200" style={{ backgroundColor: color }}>
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2"> 
          <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-xl">
              <button onClick={()=>setColor("red")} className="outline-none rounded-full shadow-lg" style={{backgroundColor:"red"}}>Red</button>
              <button onClick={()=>setColor("pink")} className="outline-none rounded-full shadow-lg" style={{backgroundColor:"pink"}}>pink</button>
              <button onClick={()=>setColor("blue")} className="outline-none rounded-full shadow-lg" style={{backgroundColor:"blue"}}>blue</button>
              <button onClick={()=>setColor("magenta")} className="outline-none rounded-full shadow-lg" style={{backgroundColor:"magenta"}}>magenta</button>
              <button onClick={()=>setColor("lightblue")} className="outline-none rounded-full shadow-lg" style={{backgroundColor:"lightblue"}}>skyblue</button>
              <button onClick={()=>setColor("orange")} className="outline-none rounded-full shadow-lg" style={{backgroundColor:"orange"}}>orange</button>


          </div>
        </div>
      </div>
    </>
  )
}

export default App
