import React from 'react'
import './Task4.css'
const Element = (props) => {
  return (
    <div className='element'>
        <div >
      <h3>{props.year}</h3>
      <h3>{props.name}</h3></div>
      <h3>{props.color}</h3>
      <p>${props.price}</p>
      
    </div>
  )
}

export default Element
