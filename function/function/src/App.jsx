import React,{useState} from 'react'
// import Btn from './btm'
// const App = () => {
//   const [first, setfirst] = useState(0)
//   function Increase(){
// setfirst(first+1)
//   }
//    function Decrease(){
// setfirst(first-1)
//   }
//   function Jump(){
//     setfirst(first+5)
//   }
//   return (
//     <div>
//    <h1>{first}</h1>
//    <button onClick={Increase}>Increase</button>
//    <button onClick={Decrease}>Decrease</button>
//    <button onClick={Jump}>jump by 5</button>
//    <Btn />
//     </div>
//   )
// }
// import React from 'react'

const App = () => {
   const [first, setfirst] = useState([10,20,30])
   const  oncl = ()=>{
      var num=[...first]
      num.push(89)
        setfirst(num)
    }
  
  return (
    <div>
      <h1>{first}</h1>
      <button onClick={oncl}>click here</button>
    </div>
  )
    
  
}



export default App