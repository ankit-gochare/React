import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const Nav2 = () => {

    // const data = useContext(ThemeDataContext)

    const [theme] = useContext(ThemeDataContext)

  return (
    <div className='nav2  flex gap-30' >
        <h4>Home</h4>
        <h4>About</h4>
        <h4>Services</h4>
        {/* <h4>{theme}</h4> */}
    </div>
  )
}

export default Nav2