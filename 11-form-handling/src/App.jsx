import React from 'react'

const App = () => {
  
  const submitHandler = (e) => {
    e.preventDefault();  // to prevent the default behaviour of the browser to refresh the page when submitting form
    console.log("form submitted.....")
  }
  
  return (
    <div>
      
      <form onSubmit={ (e)=> {
        submitHandler(e)
      }}>

        <input type="text" name="name" placeholder='Enter your name' /> <br />
        <button>Submit</button>
      
      </form>

    </div>
  )
}

export default App