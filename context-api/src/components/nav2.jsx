import React from 'react'
import { useContext } from 'react'
import { postDataContext } from '../context/Themecontext'

const nav2 = (props) => {
   const data= useContext(postDataContext)
  return (
    <div className='nav2'>
        <h4>Home</h4>
        <h4>Contact</h4>
        <h4>About</h4>
        <h4>Services</h4>
     
     <h4>{data}</h4>
    </div>
  )
}

export default nav2
