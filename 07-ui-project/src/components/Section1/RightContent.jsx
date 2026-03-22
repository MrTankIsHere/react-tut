import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
    console.log(props.users);
    
  return (
    <div id="right" className='h-full w-2/3 p-6 rounded-4xl flex flex-nowrap gap-10 overflow-auto'>
        
        {
            props.users.map( (elem,idx)=> {
                return <RightCard color={elem.color} key={idx} id={idx} img={elem.image} intro={elem.intro} tag={elem.tag}/>
            })
        }
        
    </div>
  )
}

export default RightContent