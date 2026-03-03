import React from 'react'
import { ArrowRight } from 'lucide-react';
import RightCardContent from './RightCardContent';

const RightCard = (props) => {
  return (
    <div className='h-full w-80 bg-red-300 rounded-4xl overflow-hidden relative shrink-0' >
        <img  className='h-full w-full object-cover ' src={props.img} alt="" />

        
        <RightCardContent tag={props.tag} intro={props.intro}  id={props.id} color={props.color} />
    </div>
  )
}   

export default RightCard