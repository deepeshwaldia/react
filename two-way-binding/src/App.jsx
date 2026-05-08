import React from 'react'
import { useState } from 'react'

const App = () => {
  const [Title, setTitle] = useState('')
  const submithandler =(e)=>{
    e.preventDefault()
    console.log("form submited by",Title);
    setTitle('');
  }
  
  return (
    <div>
      <form onSubmit={(e)=>{
        submithandler(e)
      }}>
        <input type="text" placeholder='enter your name' onChange={(e)=>{
         setTitle(e.target.value)
        }} value={Title} />
        <button>
          Submit
        </button>
      </form>
    </div>
  )
}

export default App
