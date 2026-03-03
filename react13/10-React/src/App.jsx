// import React, { useState } from 'react'

// const App = () => {

//   // const [num, setnum] = useState(10)

//   // const btnClicked = ()=>{
//   //   setnum(num+5)
//   //   console.log(num)
//   // }

//   // const btnClicked = ()=>{
//   //   setnum(num+5)
//   //   console.log(num)
//   // }

//   // const btnClicked = ()=>{
//   //   setnum(num)
//   //   console.log(num)
//   // }

//   const [obj, setobj] = useState({user: 'Sarthak' , 'age': 29 , 'email': 'sarthak@gmail.com'})

//   // const btnClicked = ()=>{
//   //   // console.log(obj.user)

//   //   // hmne ek nya obj bnaya h jo ki barabar h purane obj se
//   //   const newObj = {...obj}
//   //   // console.log(newObj)
//   //   newObj.user= 'Aman'
//   //   // console.log(newObj.user)
//   //   setobj(newObj)
//   // }

//   // the other method
//   const btnClicked = ()=>{
//     setobj(prev=>({...prev , age:30 , user:'Rohit'}))
//   }

//   return (
//     <div>
//       <h1>{obj.user} , {obj.age} </h1>
//       <button onClick={btnClicked} >Click</button>
//     </div>
//   )
// }

// export default App










// with arrays
// import React, { useState } from 'react'

// const App = () => {

//   const [num, setnum] = useState([10,20,30,40])

//   // const btnClicked = ()=>{
//   //     const newNum = [...num]
//   //     console.log(newNum)
//   //     newNum.push(99)
//   //     console.log(newNum)

//   //     setnum(newNum)
//   // }


//   return (
//     <div>
//       <h1>{num} </h1>
//       <button onClick={btnClicked} >Click</button>
//     </div>
//   )
// }

// export default App






// Batch update
import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(10)

  // in efficient 
  // const btnClicked = ()=>{
  //   console.log("chl ra h")
  //   setNum(num+1)
  //   setNum(num+1)
  //   setNum(num+1)
  // }

  // efficient
  const btnClicked = ()=>{
    setNum(prev => (prev+1))
    setNum(prev => (prev+1))
    setNum(prev => (prev+1))
    setNum(prev => (prev+1))
  }

  return (
    <div>
      <h1>{num} </h1>
      <button onClick={btnClicked} >Click</button>
    </div>
  )
}

export default App