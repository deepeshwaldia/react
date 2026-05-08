import React from 'react'
import Rightcontent from './rightext'
import Leftcontent from './Lefttext'
const center = (props) => {
  return (
    <div className='py-4 px-18 h-[90vh] justify-between items-center flex gap-10'>
        
        <Leftcontent />
        <Rightcontent users={props.users}/>
      
    </div>
  )
}

export default center
