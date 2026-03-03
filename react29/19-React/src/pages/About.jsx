import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {

   const navigate = useNavigate()

  const navHome = ()=>{
    // console.log('Navigating to Home Page')
   navigate('/')
  }

  return (
    <div>
      
      <h1>About Page</h1>
    </div>
  )
}

export default About