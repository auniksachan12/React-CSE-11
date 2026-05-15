import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Greeting from './Greeting'
import Student from './components/student'

function App() {

  return (
    <>
      
    <div className="container">
      <h1>Student Information</h1>

      <Student 
        name="Aunik sachan" 
        course="Computer Science" 
        marks={85} 
      />

      <Student 
        name="Abhay sachan" 
        course="Information Technology" 
        marks={92} 
      />

      <Student 
        name="Atharv sachan" 
        course="Electronics" 
        marks={90} 
      />

    </div>
    </>
    
  )
}

export default App
