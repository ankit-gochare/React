import React from 'react'
import { Link } from 'react-router-dom' 

const Navbar = () => {
  return (
    <div className='flex py-4 px-8 justify-between bg-cyan-800 items-center' >
        <h2 className='text-4xl font-bold' >Sheriyans</h2>

        <div className='flex gap-10 text-2xl font-medium' >
            <Link to='/' >Home</Link>
            <Link to='/courses'>Course</Link>
            <Link  to='/about'>About</Link>
            <Link to='/contact'>Contact</Link>
            <Link to='/product'>Product</Link>
            
        </div>
    </div>
  )
}

export default Navbar