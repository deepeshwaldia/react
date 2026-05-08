import React from 'react'
import Rightcard from './rightcard'
const rightext = (props) => {
  return (
    <div id='right' className='w-2/3 h-full overflow-x-auto rounded-4xl bg-blue-300 flex flex-nowrap gap-10'>
     {props.users.map(function(elem,idx){
        return <Rightcard id={idx+1} img={elem.img} tag={elem.tag}/>
     })}
    </div>
  )
}

export default rightext
