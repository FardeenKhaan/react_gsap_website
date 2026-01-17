import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Agency from './pages/Agency'
import Navbar from './components/Navigation.jsx/Navbar'
import FullScreenNav from './components/Navigation.jsx/FullScreenNav'

const App = () => {
  
  return (
    <div className='text-white'>
      <Navbar />
      <FullScreenNav />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path ='/projects' element={<Projects />}/>
        <Route path ='/agents' element={<Agency />}/>
        
      </Routes>
    </div>
  )
}

export default App
