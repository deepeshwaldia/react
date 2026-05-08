import React from 'react'
import Navbar from './components/navbar'
import { useState } from 'react'
const App = () => {
  const [theme, settheme] = useState('light')
  return (
    <div>
      <Navbar theme={theme}>
        <h2>this is navbar</h2>
      </Navbar>
    </div>
  )
}

export default App
