// import React, { useEffect, useState } from 'react'

// const App = () => {


//   // usestates ko hmesha sbse phle hi likhna chahiye 
//   const [num, setNum] = useState(0)
//   const [num2, setNum2] = useState(0)

//   // const r = Math.random() 
//   // const random = ()=>{
//   //   console.log(r)
//   // }

//   // random()

//   useEffect(()=>{
//     console.log("UseEffect is running")
//   } ,[num] )


//   return (
//     <div>
//       ye h ji App is the krlo chahe check is the bhg.....

//       <h1>num1 is {num} </h1>
//       <h1>num2 is {num2} </h1>
//       <button className='px-30 py-10 bg-gray-700 rounded-2xl active:scale-90'
//       onMouseEnter={()=>{
//         setNum(num+1)
//       }}  onMouseLeave={()=>{
//         setNum2(num2+3)
//       }} >Hover</button>
//     </div>
//   )
// }

// export default App 


import React, { useEffect, useState } from 'react'

const App = () => {

  const [A, setA] = useState(0)
  const [B, setB] = useState(0)


  const aChanging = ()=>{
    console.log('A is changed')
  }

  const bChanging = ()=>{
    console.log('B is changed')
  }

  useEffect(()=>{
    // console.log('UseEffect is running.')
    aChanging()
  },[A])

  useEffect(()=>{
    bChanging()
  },[B])

  return (
    <div>
      <div className='flex gap-76' >
        <h1 className='text-3xl ml-34 ' >A {A} </h1>
        <h1 className='text-3xl ' >B {B} </h1>
      </div>

      <div className='flex gap-10' >
      <button className='px-30 py-10 bg-gray-700 rounded-2xl active:scale-90' onClick={()=>{
        setA(A+1)
      }} >Change A</button>

      <button className='px-30 py-10 bg-gray-700 rounded-2xl active:scale-90' onClick={()=>{
        setB(B-1)
      }} >Change B</button>

      </div>
    </div>
  )
}

export default App