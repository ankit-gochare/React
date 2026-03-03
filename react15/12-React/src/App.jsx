import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')

  const submitHandler = (e)=>{
      e.preventDefault()
      console.log("Form submitted by" , title)

      settitle('')
  }

  return (

    <div>
      <form action="" onSubmit={(e)=>{
        submitHandler(e)
      }} >

        {/* <input className='px-20 py-10 m-10 text-2xl bg-gray-500' type="text" placeholder='Enter you name' onChange={(e)=>{
          console.log('user entering.' , e.target.value)
        }} /> */}

        {/* <input className='px-20 py-10 m-10 text-2xl bg-gray-500' type="text" placeholder='Enter you name' value='' onChange={(e)=>{
          console.log('user entering.' , e.target.value)
        }} /> */}

        {/* <input className='px-20 py-10 m-10 text-2xl bg-gray-500' type="text" placeholder='Enter you name' value='' /> */}


        {/* <input className='px-20 py-10 m-10 text-2xl bg-gray-500' type="text" placeholder='Enter you name' value='sarthak' /> */}

        {/* <input className='px-20 py-10 m-10 text-2xl bg-gray-500' type="text" placeholder='Enter you name' value={title} /> */}

        {/* <input className='px-20 py-10 m-10 text-2xl bg-gray-500' type="text" placeholder='Enter you name' value={title} onChange={(e)=>{
          console.log('user entering.' , e.target.value)
        }} /> */}.


        <input className='px-20 py-10 m-10 text-2xl bg-gray-500' type="text" placeholder='Enter you name' value={title} onChange={(e)=>{
          settitle(e.target.value)
        }} />

        <button className='px-20 py-10 m-10 text-2xl bg-gray-500' >Submit</button>

      </form>
    </div>
  )
}

export default App
