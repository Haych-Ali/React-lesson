import React, { useState } from 'react'

export default function Counter() {
  
  /*
    ? useState()
    *one of react hooks it binds variable to afunction
    *the funciton is bound to state
    *which is bound to virtualDOM
    * if the variable changes, the DOM refreshes
    * thisone way data binding (hydration)
    * syntax:
    * let {variableName, setVarabileName}= useState(initalValue)
  */
  let [count, setCount] = useState(0)
  
  return (
    <div className='counter-container'>
      {/* callback inside setState fx gives access to prevValue */}
      <button onClick={()=> setCount(prevValue=>prevValue-1)}>-</button>
      <span>{count}</span>
      <button onClick={()=> setCount(count+1)}>+</button>
    </div>
  )
}
