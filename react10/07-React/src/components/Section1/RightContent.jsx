import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-2/3  p-6 flex gap-15  rounded-4xl flex-nowrap overflow-x-auto' >
        
        {props.users.map((user,idx)=>{
          return <RightCard key={idx} id={idx} img={user.img} intro={user.intro} tag={user.tag} color={user.color}  />
        })}
    </div>
  )
}

export default RightContent