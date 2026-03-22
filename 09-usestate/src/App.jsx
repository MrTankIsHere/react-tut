import React, { useState } from 'react'

const App = () => {
  
  // var a = 20;
  
  // // Aa rite value nai badle view (screen) ma, khali console ma badalse
  // function changeA(){
  //   console.log(a)
  //   a++
  //   console.log(a)
  // }

  // const [num, setNum] = useState(10)
  // const [username, setUsername] = useState('Bhautik')

  // function changeNum() {
  //   setNum(30)
  //   setUsername('Dhaval')
  // }

  const [count, setCount] = useState(0)



  return (
    <div>

      <h1>{count}</h1>
      <button onClick={()=>{setCount(count+1)}}>Increase</button>
      <button onClick={()=>{setCount(count-1)}}>Decrease</button>
      <button onClick={()=>{setCount(count+5)}}>Jump By 5</button>
      <button onClick={()=>{setCount(count/5)}}>Divide By 5</button>

       {/* <h1>Value of a is: {num}</h1>
       <h1>Value of name is: {username} <br /> {users} </h1>
      <button onClick={changeNum}>click</button> */}

      {/* Aa rite value nai badle view (screen) ma, khali console ma badalse
      <h1>Value od a is: {a}</h1>
      <button onClick={changeA}>click</button> */}

    </div>
  )
}

export default App