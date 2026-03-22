import React from 'react'
import { useState } from 'react';

const App = () => {

  // two way binding - aap directly kuchh bhi manage nahi kr sakte ho react me
  // aapko react ko batana padta hi ki wo kuchh changes kre application me

  const [title, setTitle] = useState("")
  
  const submitHandler = (e) => {
    e.preventDefault();  // to prevent the default behaviour of the browser to refresh the page when submitting form
    console.log("form submitted by", title)

    setTitle("")
  }
  
  return (
    <div>
      
      <form onSubmit={ (e)=> {
        submitHandler(e)
      }}>

        <input 
          type="text" 
          name="name" 
          value={title}
          placeholder='Enter your name' 
          
          // onChange={()=>{
          //   console.log("inputtingggggg");
            
          // }}

          onChange={(e)=>{

            // console.log(e.target.value)

            setTitle(e.target.value);
            // console.log(e.target.value)
          }}
        /> <br />

        <button>Submit</button>
      
      </form>

    </div>
  )
}

export default App