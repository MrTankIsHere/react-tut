import React from 'react'

const RightCardContent = (props) => {
  return (

     <div className='absolute top-0 left-0 w-full h-full p-9 flex flex-col justify-between'>
            <h2 className='bg-white rounded-full h-10 w-10  flex justify-center items-center text-medium font-bold'> {props.id+1} </h2>
            <div>
                <p className='text-shadow-2xs text-lg leading-relaxed font-semibold text-white mb-14'> {props.intro} </p>

                <div className='flex justify-between'>

                    <button style={{background:props.color}} className='text-white font-medium px-8 py-3 rounded-full'> {props.tag} </button>

                    <button style={{background:props.color}} className='text-white font-medium px-4 py-2 rounded-full'>
                        <i className="ri-arrow-right-line"></i>
                    </button>

                </div>
            </div>
        </div>

)
}

export default RightCardContent