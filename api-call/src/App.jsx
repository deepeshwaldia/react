import React from 'react'
import axios from 'axios'
const App = () => {
async  function getdata(){
    const response =await fetch('https://jsonplaceholder.typicode.com/todos/20');
    const data =await response.json();
    console.log(data);
console.log('data a gya');
  }
  const getdata2 = async()=>{
   const response=await axios.get('https://jsonplaceholder.typicode.com/todos/1')
   console.log( response.data);
  }
  return (
    <div onClick={getdata2}>
      GET DATA
    </div>
  )
}

export default App
