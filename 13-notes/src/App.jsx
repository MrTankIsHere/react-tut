import { X } from 'lucide-react'
import React, {useState} from 'react'

const App = () => {
  
  const [title, setTitle] = useState("")
  const [details, setDetails ] = useState("")
  
  const [task, setTask] = useState([])

  const submitHandler = (e)=> {
    e.preventDefault()

    const copyTask = [...task];
    copyTask.push({title, details})
    // console.log(copyTask);
    
    setTask(copyTask)

    console.log(task);
        
    // // to print on console
    // console.log(title);
    // console.log(details);
    
    // to empty input fields 
    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx)=> {
    const copyTask = [...task]

    copyTask.splice(idx,1)
    setTask(copyTask)

    // console.log(copyTask[idx])
    // console.log(idx)
    // console.log("deleted")
  }
  
  return (
    <div className='min-h-screen bg-black text-white lg:flex lg:h-screen'>
    

      <form className='flex lg:w-1/2 items-start flex-col gap-4 p-10'
        onSubmit={(e)=>{submitHandler(e)}}>
          
          <h1 className='w-full text-4xl font-bold text-center'>Add Notes</h1>

            {/* Pehla input for Heading */}
            <input 
            type="text" 
            placeholder='Enter Notes Heading'
            className='px-5 w-full font-medium py-2 border-2 outline-none rounded' 
            value={title}
            onChange={(e)=>{
              setTitle(e.target.value)
              // console.log(e.target.value)
            }} />

          {/* Detailed wala input */}
          <textarea 
            type="text"
            placeholder='Write Details' 
            className='px-5 h-32 w-full py-2 font-medium flex items-center flex-row border-2 outline-none rounded'
            value={details}
            onChange={(e)=>{
              setDetails(e.target.value)
              // console.log(e.target.value)
            }} />

          <button 
            className='bg-white active:bg-gray-200 active:scale-95 outline-none font-medium w-full w-1/2 text-black px-5 py-2 rounded'>Add Note</button>

          {/* <img className='rotate-y-180 h-52' src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small/a-black-and-white-drawing-of-a-man-writing-png.png" alt="" /> */}

      </form>

      <div className='lg:w-1/2 lg:border-l-2 p-10 flex flex-col lg:h-full'>
        <h1 className='text-4xl text-center font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto overflow-y-auto flex-1 notes-contain'>
          
          {task.map(function(elem, idx){
            return <div key={idx} className="relative flex justify-between flex-col items-start h-52 w-40 rounded-2xl text-black pt-9 pb-4 px-4 bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              
              {/* <h2 className='absolute top-5 right-5 bg-red-500 p-1 text-xs rounded-full'><X size={16} color="#ffffff" strokeWidth={2.75} /></h2> */}
             
             <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-4 leading-tight text-xs font-semibold text-gray-600'>{elem.details}</p>
             </div>

             <button onClick={()=>{
                deleteNote(idx)
             }} className='w-full py-1 text-xs rounded font-bold bg-red-500 cursor-pointer active:scale-95 text-white '>Delete</button>

            </div>
          })}

        </div>
      </div>
      

    </div>
  )
}

export default App