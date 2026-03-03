import React, { useState } from 'react'
import Navbar from './components/Navbar'

const App = () => {

  const [theme, settheme] = useState('Light')

  return (
    <>
    <div className='bg-black text-white h-screen' >
      <h1>Theme is {theme} </h1>

      <Navbar theme={theme} settheme={settheme} />
    </div>

    
    </>
  )
}

export default App