import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'


const App = () => {

  const [userData, setUserData] = useState([])

  const [page, setpage] = useState(1)

  const PageUp = ()=>{
    setUserData([])
    setpage(page+1)
  }

  const PageDown = ()=>{
    if(page>1)
    {
      setUserData([])
     setpage(page-1)
    }

  }


  const getData = async ()=>{
    // console.log("Data aa gya ")
    const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=10`)

    // console.log(response)
    // console.log(response.data)
    setUserData(response.data)
    console.log(userData)
  }

  useEffect(()=>{
    getData();
  },[page])

  let printUserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold' >Loading....</h3>
  if(userData.length>0)
  {
    printUserData = userData.map((elem , idx )=>{
      return (
      <div key={idx} >
        <Card elem={elem} />
      </div>)
    })
  }

  return (
    <div className='bg-black h-screen text-white p-4 overflow-auto  '>
    
      {/* <button className='bg-green-600 text-white px-5 py-2 rounded mb-3 active:sacle-95  ' onClick={getData} >Get Data</button> */} 

      <div className='flex flex-wrap h-[83%] gap-4 p-2' >
        {printUserData}
      </div>

      <div className='flex justify-center items-center p-4 gap-5' >

        <button style={{opacity: page===1 ? 0.5 :1}}  className='bg-amber-600 text-white px-5 py-2 rounded mb-3 active:scale-90 cursor-pointer' onClick={PageDown} >Prev</button>

      <h2 className='px-5 py-2 bg-black rounded mb-3 text-white text-3xl font-semibold' >Page {page} </h2>
      
        <button className='bg-amber-600 text-white px-5 py-2 rounded mb-3 active:scale-90 cursor-pointer' onClick={PageUp} >Next</button>

     </div>

    </div>
  )
}

export default App