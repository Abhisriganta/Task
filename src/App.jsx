import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Project1 from "./project1.jsx";


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Project1 />
    </>
  )
}

export default App
