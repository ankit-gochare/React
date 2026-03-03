import React, { useState } from 'react'
import { Delete } from 'lucide-react';

const App = () => {

  const [title, settitle] = useState('')

  const [details, setdetails] = useState('')

  const [task, settask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()
    // console.log(title)
    // console.log(details)

    const copyTask = [...task];
    // console.log(copyTask)
    copyTask.push({title , details})
    // console.log(copyTask)
    settask(copyTask)
    console.log(task) // ek step pichhe chlega 
    settitle('')
    setdetails('')
  }

  const deleteNote = (idx)=>{
    // console.log('Note deleted')
    const copyTask = [...task]
    // console.log(copyTask)
    // console.log(idx)
    // console.log(copyTask[idx]),

    copyTask.splice(idx ,1)

    settask(copyTask)
  }

  return (
    <div 
    className='h-full lg:flex bg-black text-white' 
    >
      
      <form 
      className='flex flex-col items-start  gap-5 p-10 lg:w-1/2 ' 
      onSubmit={(e)=>{
        submitHandler(e)
      }} 
      action="">

        <h1 className='text-4xl font-bold' >Add Notes :</h1>

        {/* title input */}
        <input 
        type="text" 
        placeholder='Enter Notes Heading' 
        className='px-5 py-2  border-2 rounded w-full outline-none font-medium ' value={title} 
        onChange={(e)=>{
          settitle(e.target.value)
        }} />

        {/* detaileded explaination */}
        <textarea  
        className='px-5 py-2 h-40 border-2 rounded w-full outline-none font-medium ' 
        placeholder='Write details here'  
        name="" id="" 
        value={details}
        onChange={(e)=>{
          setdetails(e.target.value)
        }} ></textarea>

        <button className='bg-white w-full text-black px-5 py-2 rounded outline-none font-medium active:bg-gray-500 active:scale-95  ' >Add Notes</button>

      </form>

      <div className='p-10 lg:w-1/2  lg:border-l-2' >
        <h1 className='text-4xl font-bold' >Recent Notes :</h1>

        <div className='flex flex-wrap gap-5 h-[90%] overflow-auto mt-5  items-start justify-start' >
          {task.map((task, idx)=>{
            return (
              <div key={idx} className='relative h-55 w-45 rounded-2xl  text-black px-4 py-8 bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxe5eaFoyADbVAR-9vyh6h0TyCw6XhGBplPQ&s")] bg-cover  ' >

                <h2 onClick={()=>{
                  deleteNote(idx)
                }}  
                className='absolute  top-2 right-2 bg-red-600 p-1 rounded cursor-pointer active:scale-80 active:bg-red-900 '><Delete size={17} strokeWidth={2.75} /></h2>

                <h3 className='leading-tight text-xl  font-bold' >{task.title}</h3>

                <p className='mt-3 leading-tight text-gray-500 font-medium' >{task.details} </p>
          </div>
            )
          })}

      </div>
      </div>

    </div>
  )
}

export default App