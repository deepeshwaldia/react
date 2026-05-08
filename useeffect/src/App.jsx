import React from 'react'
import { useEffect,useState } from 'react'

const App = () => {
  const [first, setfirst] = useState(0)
  const [second,setsecond]=useState(10)
  useEffect(function(){
    console.log("use effect is runnig...")
  },[first])
  function increase(){
    // setfirst(first+1)
    setsecond(second+1)

  }
  return (
    <div>
      <h1>{first},{second}</h1>
      <button onClick={increase}
      
      >Click</button>
    </div>
  )
}

export default App
