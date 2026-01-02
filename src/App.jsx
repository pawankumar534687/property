import React, { useState } from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom"
import Home from './components/home/Home'
import Navbar from "./components/navbar/Navbar"
import Footer from './components/footer/Footer'
import LoginModel from './components/accounts/LoginModel'


function App() {
  const [showLogin, setShowLogin] = useState(false)


  return (
    <>

      <Navbar onClickShow={() => setShowLogin(true)} />
      {showLogin && (<LoginModel onClose={() => setShowLogin(false)} />)}
      <Routes>

        <Route path='/' element={<Home />} />
      </Routes>
      <Footer />

    </>
  )
}

export default App
