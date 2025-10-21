import React from 'react'
import Signup from './components/Signup'
import Login from './components/Login'
import Homepage from './components/Homepage'
import { BrowserRouter,Routes,Route } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/home' element={<Homepage/>}/>
      </Routes>
      
      </BrowserRouter>
      
    </div>
  )
}

export default App