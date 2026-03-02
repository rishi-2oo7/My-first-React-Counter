import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)
  useEffect(()=>{
    alert("Welcome to my page");
  },[]) 
  useEffect(()=>{
    alert("Count was changed");
  },[count])

  return (
    <>
    <Navbar color ="cyan"/>
      <div>The count is {count}</div>
      <button onClick={()=>{setCount(count+1)}}>Update count</button>
      
    </>
  )
}

export default App
