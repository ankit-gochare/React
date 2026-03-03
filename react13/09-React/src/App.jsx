// import React from 'react'
// import {useState} from 'react'

// const App = () => {

//   // let a= 12;

//   // const changeA= ()=>{
//   //   // console.log("button is clicked")
//   //   console.log("a before" , a)
//   //   a++;
//   //   console.log('a after' , a)
//   // }
  
//   // const [a, setA] = useState(20)
//   // const [username, setUser] = useState('Sarthak')

//   // const changeA = ()=>{
//   //    setNum(300)
//   //    setusers('Harsh')
//   // }

//   const [users, setusers] = useState(['Sarthak' , 'Harsh' , 'Rohit'] )

//   const [nums, setnums] = useState([10,20,30])
  

//   const changeA = ()=>{
//      setnums([100,200,300]);
//      setusers(['Ankit ' , 'Kapil ' , 'Aman ']);
//   }

//   return (
//     <div className='h-screen'>
//         <h1>The value of A is {nums}</h1>
//         <h1>the user is ,{users}</h1>

//         <button onClick={changeA} >Change</button>
//     </div>
//   )
// }

// export default App




import React, { useState } from 'react'

const App = () => {

  const [num, setnum] = useState(0)

  const Inc = ()=>{
    // console.log('increasing')
    setnum(num+1)
    // num++ will not work
  }

  const Dec = ()=>{
    // console.log('decreasing')
    setnum(num-1)
    // num-- will not work
  }

  const Reset = ()=>{
    setnum(0)
  }

  return (
    <div className='flex flex-col justify-center items-center pt-20' >

      <div>
      <h1 className='bg-gray-500 py-10 px-59 m-5 w-max text-9xl rounded-2xl' >{num}</h1>
      </div>

      <div>
      <button className='px-20  py-10 m-5 bg-gray-400 text-2xl rounded-2xl' onClick={Inc} >Increase</button>

      <button className='px-20  py-10 m-5 bg-gray-400 text-2xl rounded-2xl' onClick={Dec} >Decrease</button>
      </div>

      <div>
        <button className='px-20  py-10 m-5 bg-gray-400 text-2xl rounded-2xl' onClick={Reset} >Reset</button>
      </div>

    </div>
  )
}

export default App
