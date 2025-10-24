import React from 'react'
import Task1 from './Task1/Task1'
import Task2 from './Task2/Task2'
import Hayr from './Salom/Hayr'
import Task4 from './Task4/Task4'
import Task5 from './Task5/Task5'
import Task6 from './Task6/Task6'
import Header from './Task7/Header'
import Banner from './Task7/Banner'
import Footer from './Task7/Footer'

const App = () => {
  return (
    <div className='container'>
      <ol>
      <Task1/>
      <Task2/>
      <Hayr/>
      <Task4/>
      <Task5/>
      <Task6/>
      <Header/>
      <Banner/>
      <Footer/>
</ol>
    </div>
  )
}

export default App

