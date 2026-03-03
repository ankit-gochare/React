import React from 'react'
import {Link} from 'react-router-dom'
import { Outlet } from "react-router-dom";

const Product = () => {
  return (
    <div>
      <div className='flex justify-center gap-10 py-4' >
        <Link className='text-x font-semibold' to='/product/men' >Men's</Link>
        <Link className='text-x font-semibold' to='/product/women' >Women's</Link>
        <Link className='text-x font-semibold' to='/product/kids' >Kids'</Link>
      </div>
      {/* <h1>Product Page</h1> */}

      <Outlet />
     </div>
  )
}

export default Product