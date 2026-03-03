import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const Button = () => {

    
    const [theme , settheme] = useContext(ThemeDataContext)

    const changeTheme = ()=>{
        settheme('Dark')   
    }

  return (
    <div>
        <button  className='bg-amber-300 px-5 py-2  ' onClick={changeTheme} >Change Theme {theme} </button>
    </div>
  )
}

export default Button