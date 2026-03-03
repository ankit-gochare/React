import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar2 = () => {

   const navigate = useNavigate()

  const navHome = ()=>{
    // console.log('Navigating to Home Page')
   navigate('/')
  }

  return (
    <div className='py-2 px-5 bg-cyan-800' >
        <button className='bg-amber-500 px-5 py-2 rounded m-2 cursor-pointer active:scale-90 font-medium' onClick={navHome} >Return to Home Page</button>

      <button className='bg-amber-500 px-5 py-2 rounded m-2 cursor-pointer active:scale-90 font-medium'onClick={()=>{
        navigate(-1)
      }} >Back</button>
    </div>
  )
}

export default Navbar2