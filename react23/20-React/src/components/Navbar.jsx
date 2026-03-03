import React, { useContext } from 'react'
import Nav2 from './Nav2'
import { ThemeDataContext } from '../context/ThemeContext'


const Navbar = () => {

    const [theme] = useContext(ThemeDataContext)
    // console.log(data)

  return (
    // <div className='nav text-4xl font-bold flex bg-cyan-500 justify-between items-center px-20 py-10 {theme} ' >

    <div className={theme} >

        <h2>Sheriyans </h2>

        <Nav2  />
    </div>
  )
}

export default Navbar