import React, { useState } from 'react'

/*
  ? Props
  * object
  * allows you to move data forom parent to child component
  * (we can cheat to grow form child to parent)
  * it uses attribute and a parameter to get it done
  * are immutable (cannot be changed)
*/
export default function Welcome(props) {
  console.log(props)
  let [name,setName] =useState(props.studentNames[0])
  /*
    ? Return (render) statment rules
    * no return
    * no conditionals other than ternaires
    * no loops 
  */
  return (
    <div>
      <input onKeyUp={(e)=>setName(e.target.value)} type="text" />
      {props.studentNames.map((student,i)=>(<h3 key={i}>Greetings, {student}</h3>)
      )}
      <button onClick={()=>props.setStudentNames(prev => prev.slice(0,-1))}>Pop</button>
    </div>
  )
}
