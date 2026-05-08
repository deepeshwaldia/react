import React, { useEffect, useState } from 'react'
import axios from 'axios'
const App = () => {
  const [Userdata, setUserdata] = useState([])
  const [index, setindex] = useState(1)
async  function  getdata(){
   const response =await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
   
   setUserdata(response.data)
  }
  useEffect(function(){
    getdata()
  },[index])
  let printuserdata='loading'
  if(Userdata.length>0){
    printuserdata=Userdata.map(function(elem,idx){
     return (
    <div key={idx} className='  bg-white rounded-xl'>
      <a href={elem.url} target='black'>
        <img 
        src={elem.download_url} 
        alt="" 
        className=' h-40  object-cover m-2'/>
        <div className='text-black font-bold text-lg'>{elem.author}</div>
      </a>
    </div>
    
  )

    })
  }
  return (
    <div className='bg-black h-screen overflow-auto p-4  text-white'>
      <h1 className='fixed bg-red-500'>{index}</h1>
      <div className='flex flex-wrap gap-4'>
      {printuserdata}</div>
      <div className='flex justify-center gap-4 mt-4'>
        <button className='bg-amber-400 text-black rounded px-4 py-2 font-semibold cursor-pointer active:scale-95' onClick={()=>{
          if(index>1){
            setUserdata([])
setindex(index-1)}

        }}>prev</button>
        <button className='bg-amber-400 text-black rounded px-4 py-2 font-semibold cursor-pointer active:scale-95' onClick={()=>{
            setUserdata([])
          setindex(index +1)
        
        }}>next</button>

      </div>
    </div>
  )
}

export default App
