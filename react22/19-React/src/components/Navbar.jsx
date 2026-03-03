import React from 'react'

const Navbar = (props) => {

    // console.log(props.theme)
    // console.log(props.settheme)

  return (
    <div>
        {/* <p>{props.theme} </p> */}
        <button className='bg-white text-black' onClick={()=>{
           props.settheme('Dark') 
        }} >Change Theme </button>
    </div>
  )
}

export default Navbar