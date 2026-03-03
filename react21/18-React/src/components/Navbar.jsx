import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center px-40 py-20  bg-amber-500 ' >
        <h3 className='text-7xl' >Sheriyans</h3>

        <div className='flex items-center gap-40 text-3xl' >
          <Link to='/' >Home</Link>
          <Link to='/about' >About</Link>
          <Link to='/contact' >Contact</Link> 
          <Link to='/product' >Product</Link> 
        </div>
      </div>
  )
}

export default Navbar