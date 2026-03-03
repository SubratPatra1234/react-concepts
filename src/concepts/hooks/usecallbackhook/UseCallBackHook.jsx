import React, { useState } from 'react'
import Child from './Child'

const UseCallBackHook = () => {
  const[count,setCount]=useState(0)
  return (
    <div>
      <h1>{count}</h1>
      <button className='p-2 bg-amber-200' oncl>update</button>
      <Child/>
    </div>
  )
}

export default UseCallBackHook
