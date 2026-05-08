import React from 'react'
import Navbar from './components/navbar'
import Footer from './components/footer'
import {Route,Routes} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/contact'
import Men from './pages/men'
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/'element={<Home />}></Route>
        <Route path='/Contact'element={<Contact />}></Route>
        <Route path='/About'element={<About />}></Route>
      </Routes>
      <Routes path='/About/Men' element={<Men />}></Routes>
      <Footer />
    </div>
  )
}

export default App
