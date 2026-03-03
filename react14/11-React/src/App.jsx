// import React from 'react'

// const App = () => {

//   // const submitHandler = ()=>{
//   //     console.log("Form Submitted!")
//   // }

//   const submitHandler = (e)=>{
//       e.preventDefault()
//       console.log("Form Submitted!")
//   }

//   return (

//     <div>
//       <form action="" onSubmit={(e)=>{
//         submitHandler(e)
//       }} >
//         <input className='px-20 py-10 m-10 text-2xl bg-gray-500' type="text" placeholder='Enter you name' />
//         <button className='px-20 py-10 m-10 text-2xl bg-gray-500' >Submit</button>
//       </form>
//     </div>
//   )
// }

// export default App


import React from 'react'
import { useForm } from "react-hook-form"

const App = () => {

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors , isSubmitting },
    } = useForm();

    // const onSubmit = (data) => console.log(data)

    const delay = (d)=>{
      return new Promise((resolve , reject)=>{
        setTimeout(()=>{
          resolve()
        } , d*1000);
      })
    }

    const onSubmit = async (data) => {
      // await delay(2) // network delay

      let r = await fetch("http://localhost:3000/" , {method: "POST" ,headers: {
      "Content-Type": "application/json"
    }, body: JSON.stringify(data)})  
      let res = await r.text()
      console.log(data , res)
      // if(data.username !== "Sarthak" || data.password !== "123456789" )
      // {
      //   setError("myForm" ,{message: "Username or Password is incorrect "} )
      // }

      // if(data.username === "rohan")
      // {
      //   setError("blocked" ,{message: "The user is blocked"} ) 
      // }
    }

  return (
    <>
    {isSubmitting && <div>Loading......</div> }
      <div className="container">
        <form onSubmit={handleSubmit(onSubmit)}>
          <input {...register("username" ,{required:{value:true , message: "The username is mandatory"} , minLength:{value:5 , message: "The username must contain atleast 5 characters"}, maxLength:{value:20 , message: "The username must contain atmost 20 characters"}} )} type="text" placeholder='Enter username' />
          {errors.username && <div className='red'  >{errors.username.message}</div> }

          <br /><br />

          <input {...register("password" ,{required:{value:true , message: "Password is mandatory"} , minLength:{value:8 , message: "The password must contain atleast 8 characters"}, maxLength:{value:20 , message: "The password must contain atmost 20 characters"}} )} type="password" placeholder='Enter your password' />
          {errors.password && <div className='red'  >{errors.password.message}</div> }
         
          <br /><br />

          <input disabled={isSubmitting} type="submit" value="submit" />
          
          {errors.myForm && <div className='red'  >{errors.myForm.message}</div> }

          {errors.blocked && <div className='red'  >{errors.blocked.message}</div> }
          

        </form>
      </div>
    </>
  )
}

export default App
