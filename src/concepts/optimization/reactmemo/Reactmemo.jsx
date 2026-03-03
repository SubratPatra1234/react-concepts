import React, { useState } from 'react'
import Child from './Child'

const Reactmemo = () => {
  const[count,setCount]=useState(0)
  return (
    <div>
      <p>{count}</p>
      <button onClick={()=>setCount(count+1)} className='p-4 bg-amber-200'>count</button>
      <Child name={count}/>
    </div>
  )
}

export default Reactmemo
