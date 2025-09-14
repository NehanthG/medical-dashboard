import { useState } from 'react'
import React from 'react'
import {Routes, Route} from "react-router-dom"
import HomePage from './pages/HomePage'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'
import {Toaster} from "react-hot-toast"

function App() {


  return (
   <div>
    <Routes>
      <Route path="/" element={<HomePage/>} />
      <Route path="/signup" element={<SignupPage/>}/>
      <Route path="/login" element={<LoginPage/>} />
      <Route/>
    </Routes>
    <Toaster/>
   </div>
  )
}

export default App
