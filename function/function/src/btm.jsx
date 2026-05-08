import React from 'react'

const btm = () => {
    const [first, setfirst] = useState([10,20,30])
    function oncl(){
      const num=[...first]
        num.push(20)
        setfirst(num)
    }
  return (
    <div>
      <h1>{first}</h1>
      <button onClick={oncl}>click here</button>
    </div>
  )
}

export default btm
