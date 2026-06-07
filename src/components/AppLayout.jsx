import React from 'react'
import Header from '../Pages/Header'
import Footer from '../Pages/Footer'

import {Outlet} from 'react-router-dom'
import Navbar from '../Pages/Navbar'

const AppLayout = () => {
  return (
    <div>
      <Navbar/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default AppLayout
