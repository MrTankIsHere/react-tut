import React from 'react'

const App = () => {

  const btnClicked = () => {
    console.log("Button click karyu")
  }

  const btnClicked2 = (val) => {
    console.log(val)
  }

  return (
    <div>
      <h1>Hello Guys!</h1>

      <input onChange={(elem) => {
        console.log(elem.target.value);
      }} type="text" placeholder='Enter Name' />
      {/* onClick={()=>{
        console.log("click thayu input pr")
      }} */}
      {/* ()=>{console.log("input changing");} */}

      <button onClick={btnClicked}>Chanege User part 1</button>

      <button onClick={function () {
        btnClicked()
      }}>Chanege User part 2</button>

      <input onClick={function (elem) {
        btnClicked2(elem.target.value)
      }} type="text" placeholder='enter 2 name' />

      <button onClick={() => { console.log("bijane karyu") }}>Click</button>

      <div onMouseMove={
        (elem) => {
          console.log(elem.clientY) // mouse pointer on Y axes when moved
        }
      } className='box'></div>

      <div onWheel={
        (elem) => {
          // console.log("scrollingggggggg..............");
          console.log(elem.deltaY); // scrolling speed on Y axes

        }
      }>
        <div className="page1"></div>
        <div className="page2"></div>
        <div className="page3"></div>
      </div>



    </div>
  )
}

export default App