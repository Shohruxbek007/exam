import React from 'react'
import {Games, Apps} from "./Baza.js"
import "./Task5.css"
const Task5 = () => {
  return (
    <div className='task'>
        <h2>5</h2>
      <div className='Apps'>
        {Games.map(t => {
            return <div className='element'>
        <div >
      
      <h3>{t.name}</h3>
      <div className='hor'>
      <h3>{t.installs}</h3>
      <h3>{t.rating}</h3>
      <p>{t.size}</p></div></div>
      
    </div>
      
        })}
      </div>
       <div className='Apps'>
        {Apps.map(t => {
            return <div className='element'>
        
      <h3>{t.name}</h3>
      <div className='hor' >
      <h3>{t.installs}</h3>
      <h3>{t.rating}</h3>
      <p>{t.size}</p>
      </div>
    </div>
      
        })}
      </div>
    </div>
  )
}

export default Task5
