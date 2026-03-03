import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'

import {Route , Routes } from 'react-router-dom'
import NotFound from './pages/NotFound'
import Men from './pages/Men'
import Women from './pages/Women'
import Kids from './pages/kids'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Navbar2 from './components/Navbar2'

const App = () => {
  return (
    <div className='bg-black text-white h-screen '>
      <Navbar />
      <Navbar2 />

      <Routes>
        <Route  path='/' element={<Home />} />
        <Route  path='/about' element={<About />} />
        <Route  path='/contact' element={<Contact />} />

        <Route  path='/product' element={<Product />}> 
            <Route path='women' element={<Women />} />
            <Route path='Kids' element={<Kids />} />
        </Route>

        <Route path='*' element={<NotFound />} />


        <Route path='/product/men' element={<Men />} />

        <Route  path='/courses' element={<Courses />} />
        <Route  path='/courses/:courseId' element={<CourseDetail />} />
      
      </Routes>

      <Footer />
    </div>
  )
}

export default App