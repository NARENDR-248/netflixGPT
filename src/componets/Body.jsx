import { BrowserRouter, Routes,Route } from "react-router-dom"
import React from 'react'
import Login from "./Login"
import Brower from "./Brower"


const Body = () => {
  return (
    <div className="body">
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/brower" element={<Brower />} />
        </Routes>
        </BrowserRouter>
      
    </div>
  )
}

export default Body 