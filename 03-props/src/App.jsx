import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className="parent">

      <Card user='Bhautik' age={24} img='https://images.unsplash.com/photo-1656077217715-bdaeb06bd01f?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>

      <Card user='Aarav' age={22} img='https://images.unsplash.com/photo-1769788873190-6ae0ba661bcc?q=80&w=1460&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>

      <Card user='Bharav' age={15} img='https://images.unsplash.com/photo-1770297345695-f7ca76dfb04d?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' />

    </div>
  )
}

export default App