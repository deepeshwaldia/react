import React from 'react'
import { createContext } from 'react'
export const postDataContext=createContext()
//  export const ThemeContext = createContext()
const Themecontext = (props) => {
  return (
    <div>
   <postDataContext.provider value='Deepesh'>
    {props.children}
   </postDataContext.provider>

    </div>
  )
}


export default Themecontext
