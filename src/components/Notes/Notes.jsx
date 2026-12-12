// rfce or rfc
import React from 'react'

function Notes() {
    let title = "React"
    let date = new Date
  return (
    
    <>
      <h1 className='header'>Intro to {title}</h1>
      <p>Today's Date: {String(new Date)} </p>
      <ul>
        <li>SPA Single Page Application</li>
        <li>Compnent based</li>
        <li>Virtual Dom</li>
        <li>Function components- holds logic</li>
        <li>return - acts like a render</li>
        <li>Return can return only ONE element</li>
        <li>uses JSX which is syntatic sugarw of HTML & JS mangled up together- templating</li>
      </ul>
    </>
  )
}
// module.exports = Notes
export default Notes