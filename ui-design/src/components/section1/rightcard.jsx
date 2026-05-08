import React from 'react'

const rightcard = (props) => {
  return (
    <div className='h-full w-80 rounded-4xl shrink-0 relative overflow-hidden'>
      <img className='h-full w-full object-cover m-4 mb-2' src={props.img} alt="" />
      <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
        
      <h2 className='bg-white rounded-full h-12 w-12 flex justify-center items-center text-2xl font-bold'>{props.id}</h2>
      <div>
        <p className='text-lg leading-normal text-white mb-14'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur nesciunt id dolore nostrum harum ab aliquid eveniet animi recusandae veniam.</p>
      <div  className='flex  justify-between' >
      
        <button className='bg-blue-600 text-white font-semibold px-8 py-3 rounded-full '>{props.tag}</button>
        <button className='bg-blue-600 text-white font-semibold px-5 py-3 rounded-full '> <i className="ri-arrow-right-line"></i></button>
      </div>
      </div>
      </div>
     
    </div>
  )
}

export default rightcard
