import React from 'react'
import {Route,Routes} from 'react-router-dom'
import Home from './pages/home'
import About from './pages/about'
import Contact from './pages/contatct'
import { Link } from 'react-router-dom'
const App = () => {
  return (
    <div>
      <div className="nav ">
        <h3>coaching name</h3>
        <div >
          <a href="/">Home</a>
          <a href="/Aboutus">About</a>
          <a href="/Contact">Contact</a>
          <Link to="/">Home</Link>
          <Link to="/Aboutus">About</Link>
          <Link to="/Contact">Contact</Link>
        </div>
      </div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Aboutus' element={<About />} />
      
       <Route path='/Contact' element={<Contact />} />
      </Routes>
    </div>
  )
}

export default App
