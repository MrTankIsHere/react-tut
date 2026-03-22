import React, { useState } from 'react'

const App = () => {
  
  // const [num, setnum] = useState(10)
  // const [num, setnum] = useState({user:"Bhautik", age:39})
  // const [num, setnum] = useState([10,20,30])
  // const [num, setnum] = useState({user:"Bhautik", age:39})

  const [num, setNum] = useState(10)
  
  const btnClicked = ()=>{
    // setnum(num) //  sabb cheje aage piche chalti hai... async
    // console.log(num) // asynchronous = koy pehle chal rha, koy aage chal rha
    // console.log(num.user)
    // console.log(num.age)
    
    // const newNum = {...num}
    // newNum.user = "aarav"
    // newNum.age = 95
    // setnum(newNum)

    // const newNum = [...num]
    // newNum.push(99)
    // setnum(newNum)

    // setnum(prev=>({...prev, age:50}))


    // batch update of value---------------------
    console.log("nacho...........");
    // setNum(num+1)
    // setNum(num+1)
    // setNum(num+1)

    setNum(prev => (prev+1))
    setNum(prev => (prev+1))
    setNum(prev => (prev+1))
  }


  return (
    <div>
      {/* <h1>{num}</h1> */}
      {/* <h1>{num.user}, {num.age}</h1> */}
      {/* <h1>{num}</h1> */}
      <h1>{num}</h1>
      <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default App