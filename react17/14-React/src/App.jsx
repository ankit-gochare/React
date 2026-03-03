import React from 'react'

const App = () => {

  // localStorage.clear()
  // sessionStorage.clear()
  // localStorage.setItem('user' , 'Ankit')

  // const user = localStorage.getItem('user')
  // console.log(user)

  // localStorage.setItem('age' , '20')

  // const age = localStorage.getItem('age')
  // console.log(age)
  // localStorage.removeItem('age')

  // localStorage.clear()

  // const user ={
  //   username:'Ankit',
  //   age:'20',
  //   city:'Indore'
  // }

  // // console.log(user)

  // localStorage.setItem('user' , JSON.stringify(user))

  // const user = localStorage.getItem('user')
  // console.log(user)
  // console.log(typeof(user)) // string

   const user = JSON.parse(localStorage.getItem('user'))
  console.log(user)
  console.log(typeof(user)) // object

  return (
    <div className=''
     >App</div>
  )
}

export default App