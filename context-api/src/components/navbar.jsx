import React from 'react'
import Nav2 from './nav2'
import {useContext} from 'react'
import { postDataContext } from '../context/Themecontext'
 const navbar=(props)=>{
// const first = useContext(ThemeContext)
const postData = useContext(postDataContext)
// console.log(first)
  return (
  
    <div className='nav'>
         
      <h2>{postData}</h2>
      <Nav2 theme={props.theme}/>

    </div>
  )
}

export default navbar
