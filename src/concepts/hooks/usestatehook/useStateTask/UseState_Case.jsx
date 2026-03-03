import React, { useState } from 'react'

const UseState_Case = () => {
  const[count,setCount]=useState(0)
  // console.log(count)
  // const updateval=()=>{
  //   setCount(count+1)
  // }
  // updateval()
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>{setCount(count+1)}}>click me</button>
    </div>
  )
}

export default UseState_Case
