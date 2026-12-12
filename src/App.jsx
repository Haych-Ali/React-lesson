// const { Fragment } = require("react") 
import { Fragment } from 'react'
import { useState } from 'react'
import './App.css'

// import our component
import Notes from './components/Notes/Notes'
import Counter from './components/counter/Counter'
import Welcome from './components/Welcome/Welcome'

function App() {
  let [studentNames, setStudentNames]= useState(["Adam","Jackson","Rachel","Andrew","Jaunita"])

  // RETURN === RENDER
  return (
    <>
      {/* mount our compnent */}
      <Notes/>
      <Counter/>
      <Welcome studentNames={studentNames}
      setStudentNames={setStudentNames}/>
    </>
  )
}

export default App