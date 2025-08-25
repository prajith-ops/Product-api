import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Add from './components/Add'
import { Routes, Route } from "react-router-dom"

const App = () => {
  return (
    <div>
      <Navbar/>
       <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path="/add" element={<Add />}></Route>
      </Routes>
    </div>
  )
}

export default App
