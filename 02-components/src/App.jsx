import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      
      <Navbar />
      <Card />
      <Card />
      <Card />
      
      {/* <Card />
      {Card()}  // like a variable*/}
      {/* Card() only prints whats in it*/}
    </div>
  )
}

export default App