import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

  // const getData =  async()=>{
  //   // console.log("Data aa gya ")

  // const response = await fetch('https://jsonplaceholder.typicode.com/todos/1')

  // console.log(response)
  // }


  // const getData =  async()=>{
  // const response = await fetch('https://jsonplaceholder.typicode.com/todos')

  // const data = await response.json()
  // console.log(data)
  // }

  // using axios

  // const getData = async()=>{
  //   // console.log('naacho')
  //   const response = await axios.get('https://jsonplaceholder.typicode.com/todos/1')

  //   console.log(response)
  //   console.log(response.data)
  // }

  // const getData = async()=>{
  //   // console.log('naacho')
  //   const {data} = await axios.get('https://jsonplaceholder.typicode.com/todos/1')

  //   console.log(data) 
  // }




  // const getData = async()=>{
  //  const response = await axios.get('https://picsum.photos/v2/list')
  //  console.log(response)
  //  console.log(response.data) // array k form me milega data
  // }


  const [data, setdata] = useState([])

  const getData = async()=>{
   const response = await axios.get('https://picsum.photos/v2/list')
   
   setdata(response.data) 
  }




  return (
    <div>
      <button onClick={getData} >Get Data</button>
      <div>
          {data.map((elem , idx)=>{
            // return <h3>Hello {idx} </h3>

            return <h3>Hello {elem.author} {idx} </h3>
          })}
      </div>
    </div>
  )
}

export default App