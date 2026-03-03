import React from 'react'

const App = () => {

  const btnClicked=()=>{
    console.log('button is clicked')
  } 

  const mouseEnter=()=>{
    console.log('mouse entered on the button')
  }

  const inputChange = (arg)=>{
    console.log('user is typing' , arg)
  }

  const pageScroll=(speed)=>{
    if(speed>0)
    {
      console.log("scrolling down at speed " , speed)
    }
    else{
      console.log(`scrolling up at speed ${(speed*-1)}`)
    }
  }

  return (
    <div className='bg-gray-500 h-2xscreen' onWheel={(elem)=>{
      pageScroll(elem.deltaY)
    }} >
      {/* <button onClick={btnClicked} >Change User</button>

      <button onClick={()=>{
    console.log('button is clicked')
  } } className='m-10' >explore more</button> */}

    {/* { <input onChange={(elem)=>{console.log('user is typing' , elem.target.value)}} type="text" placeholder='Enter name' className='m-10 px-10 py-20 ' /> } */}

    {/* <input onChange={(elem)=>{
      inputChange(elem.target.value)
      }} type="text" placeholder='Enter name' className='m-10 px-10 py-20 ' />  */}

      {/* <div onMouseMove={(elem)=>{
        console.log('Naacho' , elem.clientX  , elem.clientY)
      }} className='h-200 w-200 bg-amber-900 ' ></div> */}

      <div className="page1 h-screen w-1/3 bg-gray-900 ">
      </div>

      <div className="page2 h-screen w-1/3 bg-gray-800">
      </div>

      <div className="page3 h-screen w-1/3 bg-gray-700">

      </div>

    </div>
  )
}

export default App