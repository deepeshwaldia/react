import React from 'react'

const navbar = () => {
  return (
    <div className='flex justify-between py-4 px-8 bg-amber-500'>
      <h2 className='text-xl font-bold'>Deepesh</h2>
      <div className='flex gap-8'>
<a href="/">Home</a>
<a href="/Contact">Contact</a>

<a href="/About">About Us</a>
      </div>
    </div>
  )
}

export default navbar
