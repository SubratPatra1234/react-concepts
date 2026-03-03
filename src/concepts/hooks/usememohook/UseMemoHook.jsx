import React, { useMemo, useState } from 'react'

const UseMemoHook = () => {
  const [count,setCount]=useState(0)

  const expensiveCalculation=useMemo(()=>{
    let sum = 0
    for(let i=1;i<=10000000;i++){
      sum+=i

    }
    return sum
  },[])
  console.log(expensiveCalculation)
  return (
    <div>
      <h1 className='text-3xl'>{count}</h1>
      <button className='p-4 bg-amber-200' onClick={()=>setCount(count+1)}>update</button>
    </div>
  )
}

export default UseMemoHook
