import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  
  const users = [
    {
      "image": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D ",
      "intro": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati pariatur consequatur aperiam numquam itaque perferendis!",
      "tag": "Satisfied",
      "color": "teal"
    },
    {
      "image": "https://images.unsplash.com/photo-1618488220787-aaee29f8871f?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "intro": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati pariatur consequatur aperiam numquam itaque perferendis!",
      "tag": "Uderserved",
      "color": "crimson"
    },
    {
      "image": "https://images.unsplash.com/photo-1731623884335-d8aac573f3cc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "intro": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati pariatur consequatur aperiam numquam itaque perferendis!",
      "tag": "Underbanked",
      "color": "black"
    },
    {
      "image": "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "intro": "Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati pariatur consequatur aperiam numquam itaque perferendis!",
      "tag": "Underserved",
      "color": "darkblue"
    },
  ]
  
  return (
    <div>
        <Section1 users={users}/>
        <Section2/>
    </div>
  )
}

export default App