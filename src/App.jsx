import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './compoents/Login'
import { Signup } from './compoents/Signup'
import Nav from './compoents/Nav'
import { Route, Routes } from 'react-router-dom'
import Tabl from './compoents/Table'
import StateBasics from './compoents/StateBasics'
import Count from './compoents/Count'
import Buttons from './compoents/Buttons'
import Products from './compoents/Product'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <Nav />
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/table' element={<Tabl />} />
        <Route path='/state' element={<StateBasics />} />
        <Route path='/count' element={<Count />} />
        <Route path='/button' element={<Buttons />} />
        <Route path='/product' element={<Products />} />
      </Routes>

    </>
  )
}

export default App
